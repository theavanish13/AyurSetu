import { ForbiddenException, UnauthorizedException } from "@nestjs/common";
import * as bcrypt from "bcrypt";
import { AuthService } from "../auth.service";
import { JwtAuthGuard } from "../jwt-auth.guard";
import { parseDurationSeconds, sha256Hex, signJwt, verifyJwt } from "../jwt.util";
import { normalizeIdentifier, normalizePhone, phoneLookupVariants } from "../identity.util";

const SECRET = "test-secret-key-that-is-long-enough-123";

describe("jwt.util", () => {
  const payload = { sub: "u1", email: "a@b.in", role: "CONSUMER", sid: "s1", typ: "access" as const };

  it("round-trips a valid token", () => {
    expect(verifyJwt(signJwt(payload, SECRET, 60), SECRET)).toMatchObject(payload);
  });

  it("rejects a tampered payload, wrong secret and expired token", () => {
    const token = signJwt(payload, SECRET, 60);
    const [h, , s] = token.split(".");
    const forged = Buffer.from(JSON.stringify({ ...payload, role: "SUPER_ADMIN", exp: 9e9 })).toString("base64url");
    expect(verifyJwt(`${h}.${forged}.${s}`, SECRET)).toBeNull();
    expect(verifyJwt(token, "another-secret")).toBeNull();
    expect(verifyJwt(signJwt(payload, SECRET, -1), SECRET)).toBeNull();
  });

  it("rejects alg=none tokens", () => {
    const h = Buffer.from(JSON.stringify({ alg: "none" })).toString("base64url");
    const b = Buffer.from(JSON.stringify({ ...payload, exp: 9e9 })).toString("base64url");
    expect(verifyJwt(`${h}.${b}.`, SECRET)).toBeNull();
  });

  it("parses durations", () => {
    expect(parseDurationSeconds("15m", 0)).toBe(900);
    expect(parseDurationSeconds("7d", 0)).toBe(604800);
    expect(parseDurationSeconds("bogus", 42)).toBe(42);
  });
});

describe("identity.util", () => {
  it("normalises Indian mobile formats to one key", () => {
    for (const v of ["9876543210", "+91 98765 43210", "919876543210", "+91-98765-43210"]) {
      expect(normalizePhone(v)).toBe("+919876543210");
    }
    expect(normalizeIdentifier(" A@B.IN ")).toBe("a@b.in");
    expect(phoneLookupVariants("98765 43210")).toEqual(expect.arrayContaining(["+919876543210", "9876543210"]));
  });
});

describe("JwtAuthGuard", () => {
  const config = { jwt: { secret: SECRET } } as any;
  const ctx = (authorization?: string) => {
    const request: any = { headers: { authorization } };
    return {
      request,
      context: {
        switchToHttp: () => ({ getRequest: () => request }),
        getHandler: () => null,
        getClass: () => null,
      } as any,
    };
  };

  it("rejects missing or invalid tokens", () => {
    const guard = new JwtAuthGuard({ getAllAndOverride: () => undefined } as any, config);
    expect(() => guard.canActivate(ctx().context)).toThrow(UnauthorizedException);
    expect(() => guard.canActivate(ctx("Bearer junk").context)).toThrow(UnauthorizedException);
  });

  it("enforces required platform roles", () => {
    const token = signJwt({ sub: "u1", email: "a@b.in", role: "CONSUMER", sid: "s1", typ: "access" }, SECRET, 60);
    const guard = new JwtAuthGuard({ getAllAndOverride: () => ["SUPER_ADMIN"] } as any, config);
    expect(() => guard.canActivate(ctx(`Bearer ${token}`).context)).toThrow(ForbiddenException);

    const open = new JwtAuthGuard({ getAllAndOverride: () => undefined } as any, config);
    const { context, request } = ctx(`Bearer ${token}`);
    expect(open.canActivate(context)).toBe(true);
    expect(request.user).toEqual({ id: "u1", email: "a@b.in", role: "CONSUMER", sessionId: "s1" });
  });
});

describe("AuthService security paths", () => {
  const config = {
    jwt: { secret: SECRET, expiresIn: "15m", refreshExpiresIn: "7d" },
    isProduction: false,
  } as any;
  const notifications = { sendEmail: jest.fn(), sendSms: jest.fn() } as any;

  const makePrisma = () => {
    const prisma: any = {
      user: { findFirst: jest.fn(), findUnique: jest.fn(), update: jest.fn() },
      loginThrottle: { findUnique: jest.fn(), upsert: jest.fn(), update: jest.fn(), deleteMany: jest.fn() },
      refreshToken: { findFirst: jest.fn(), update: jest.fn(), create: jest.fn(), updateMany: jest.fn() },
      userSession: { create: jest.fn(), update: jest.fn(), updateMany: jest.fn() },
      otpVerification: { findMany: jest.fn(), findFirst: jest.fn(), update: jest.fn(), updateMany: jest.fn(), create: jest.fn() },
      organizationMember: { findFirst: jest.fn().mockResolvedValue(null) },
    };
    prisma.$transaction = jest.fn(async (ops: unknown) => (Array.isArray(ops) ? Promise.all(ops) : ops));
    return prisma;
  };

  it("locks the identifier after 5 failed logins", async () => {
    const prisma = makePrisma();
    prisma.loginThrottle.findUnique.mockResolvedValue(null);
    prisma.user.findFirst.mockResolvedValue(null);
    prisma.loginThrottle.upsert.mockResolvedValue({ failedAttempts: 5, lockedUntil: null });

    const service = new AuthService(prisma, config, notifications);
    await expect(service.login({ identifier: "x@y.in", password: "Wrong1234" }, {})).rejects.toThrow(UnauthorizedException);
    expect(prisma.loginThrottle.update).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ lockedUntil: expect.any(Date), failedAttempts: 0 }) }),
    );
  });

  it("refuses to log in while locked", async () => {
    const prisma = makePrisma();
    prisma.loginThrottle.findUnique.mockResolvedValue({ lockedUntil: new Date(Date.now() + 5 * 60000) });
    const service = new AuthService(prisma, config, notifications);
    await expect(service.login({ identifier: "x@y.in", password: "Any12345" }, {})).rejects.toMatchObject({ status: 429 });
    expect(prisma.user.findFirst).not.toHaveBeenCalled();
  });

  it("logs in with correct credentials and clears the throttle", async () => {
    const prisma = makePrisma();
    prisma.loginThrottle.findUnique.mockResolvedValue(null);
    prisma.user.findFirst.mockResolvedValue({
      id: "u1",
      email: "x@y.in",
      firstName: "Asha",
      lastName: "Rao",
      platformRole: "CONSUMER",
      status: "ACTIVE",
      passwordHash: await bcrypt.hash("Correct123", 4),
      deletedAt: null,
    });
    prisma.userSession.create.mockResolvedValue({ id: "s1" });

    const service = new AuthService(prisma, config, notifications);
    const session = await service.login({ identifier: "X@Y.in", password: "Correct123" }, {});
    expect(verifyJwt(session.accessToken, SECRET)).toMatchObject({ sub: "u1", sid: "s1" });
    expect(session.user.name).toBe("Asha Rao");
    expect(prisma.loginThrottle.deleteMany).toHaveBeenCalledWith({ where: { identifier: "x@y.in" } });
  });

  it("blocks suspended accounts", async () => {
    const prisma = makePrisma();
    prisma.loginThrottle.findUnique.mockResolvedValue(null);
    prisma.user.findFirst.mockResolvedValue({
      id: "u1", status: "SUSPENDED", passwordHash: await bcrypt.hash("Correct123", 4), deletedAt: null,
    });
    const service = new AuthService(prisma, config, notifications);
    await expect(service.login({ identifier: "x@y.in", password: "Correct123" }, {})).rejects.toThrow(ForbiddenException);
  });

  it("refuses admin-console sessions for non-staff accounts", async () => {
    const prisma = makePrisma();
    prisma.loginThrottle.findUnique.mockResolvedValue(null);
    prisma.user.findFirst.mockResolvedValue({
      id: "u1", status: "ACTIVE", platformRole: "CONSUMER", passwordHash: await bcrypt.hash("Correct123", 4), deletedAt: null,
    });
    const service = new AuthService(prisma, config, notifications);
    await expect(
      service.login({ identifier: "x@y.in", password: "Correct123" }, {}, { requireAdminRole: true }),
    ).rejects.toThrow("operations console");
    expect(prisma.userSession.create).not.toHaveBeenCalled();
  });

  it("revokes the whole token family when a used refresh token is replayed", async () => {
    const prisma = makePrisma();
    prisma.refreshToken.findFirst.mockResolvedValue({
      id: "rt1", familyId: "fam1", sessionId: "s1", isUsed: true, isRevoked: false,
      expiresAt: new Date(Date.now() + 1e6), createdAt: new Date(),
      session: { isActive: true, user: {} },
    });
    const service = new AuthService(prisma, config, notifications);

    await expect(service.refresh("stolen", {})).rejects.toThrow(UnauthorizedException);
    expect(prisma.refreshToken.updateMany).toHaveBeenCalledWith({ where: { familyId: "fam1" }, data: { isRevoked: true } });
    expect(prisma.userSession.update).toHaveBeenCalledWith({ where: { id: "s1" }, data: { isActive: false } });
    expect(prisma.refreshToken.findFirst).toHaveBeenCalledWith(expect.objectContaining({ where: { tokenHash: sha256Hex("stolen") } }));
  });

  it("does not reveal whether an account exists when an OTP is requested", async () => {
    const prisma = makePrisma();
    prisma.user.findFirst.mockResolvedValue(null);
    const service = new AuthService(prisma, config, notifications);
    const res = await service.requestOtp({ identifier: "ghost@y.in", purpose: "RESET" });
    expect(res.sent).toBe(true);
    expect(res).not.toHaveProperty("devCode");
    expect(prisma.otpVerification.create).not.toHaveBeenCalled();
  });

  it("rate-limits OTP resends within a minute", async () => {
    const prisma = makePrisma();
    prisma.user.findFirst.mockResolvedValue({ id: "u1", deletedAt: null });
    prisma.otpVerification.findMany.mockResolvedValue([{ createdAt: new Date() }]);
    const service = new AuthService(prisma, config, notifications);
    await expect(service.requestOtp({ identifier: "x@y.in", purpose: "LOGIN" })).rejects.toMatchObject({ status: 429 });
  });

  it("burns an attempt on a wrong OTP and accepts the right one", async () => {
    const prisma = makePrisma();
    const user = { id: "u1", email: "x@y.in", firstName: "A", lastName: "B", platformRole: "CONSUMER", status: "ACTIVE", deletedAt: null };
    prisma.user.findFirst.mockResolvedValue(user);
    prisma.user.update.mockResolvedValue({ ...user, emailVerified: true });
    prisma.otpVerification.findMany.mockResolvedValue([]);

    const service = new AuthService(prisma, config, notifications);
    const devCode = (await service.requestOtp({ identifier: "x@y.in", purpose: "VERIFY" })).devCode as string;
    const stored = prisma.otpVerification.create.mock.calls[0][0].data;
    prisma.otpVerification.findFirst.mockResolvedValue({ id: "o1", attemptsRemaining: 5, otpHash: stored.otpHash });

    const wrong = devCode === "000000" ? "111111" : "000000";
    await expect(service.verifyContact({ identifier: "x@y.in", code: wrong })).rejects.toThrow("incorrect");
    expect(prisma.otpVerification.update).toHaveBeenCalledWith(
      expect.objectContaining({ data: { attemptsRemaining: { decrement: 1 }, isConsumed: false } }),
    );

    const ok = await service.verifyContact({ identifier: "x@y.in", code: devCode });
    expect(ok.verified).toBe(true);
    expect(prisma.otpVerification.update).toHaveBeenLastCalledWith({ where: { id: "o1" }, data: { isConsumed: true } });
  });
});
