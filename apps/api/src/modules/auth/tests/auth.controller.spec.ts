import { Test, TestingModule } from "@nestjs/testing";
import { ADMIN_REFRESH_COOKIE, AuthController, REFRESH_COOKIE } from "../auth.controller";
import { AuthService } from "../auth.service";
import { AppConfigService } from "../../../config/app-config.service";

describe("AuthController", () => {
  let controller: AuthController;
  const session = {
    accessToken: "access",
    expiresIn: 900,
    refreshToken: "raw-refresh",
    refreshMaxAgeSeconds: 604800,
    persistent: true,
    user: { id: "u1", email: "a@b.in" },
  };
  const service = {
    login: jest.fn().mockResolvedValue(session),
    refresh: jest.fn(),
    logout: jest.fn().mockResolvedValue({ success: true }),
  };
  const config = { isProduction: false, app: { apiPrefix: "api/v1" } };
  const res = () => ({ cookie: jest.fn(), clearCookie: jest.fn() }) as any;
  const req = (cookies: Record<string, string> = {}, headers: Record<string, string> = {}) =>
    ({ ip: "127.0.0.1", headers, cookies }) as any;

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        { provide: AuthService, useValue: service },
        { provide: AppConfigService, useValue: config },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it("puts the refresh token in an httpOnly cookie and never in the body", async () => {
    const r = res();
    const body = await controller.login({ identifier: "a@b.in", password: "x" }, req(), r);

    expect(body).toEqual({ accessToken: "access", expiresIn: 900, user: session.user });
    expect(body).not.toHaveProperty("refreshToken");
    expect(r.cookie).toHaveBeenCalledWith(
      REFRESH_COOKIE,
      "raw-refresh",
      expect.objectContaining({ httpOnly: true, sameSite: "lax", path: "/api/v1/auth", maxAge: 604800000 }),
    );
  });

  it("issues a session cookie (no maxAge) when keep-me-signed-in is off", async () => {
    service.login.mockResolvedValueOnce({ ...session, persistent: false });
    const r = res();
    await controller.login({ identifier: "a@b.in", password: "x", rememberMe: false }, req(), r);
    expect(r.cookie.mock.calls[0][2]).not.toHaveProperty("maxAge");
  });

  it("clears the cookie when refresh fails", async () => {
    service.refresh.mockRejectedValueOnce(new Error("expired"));
    const r = res();
    await expect(controller.refresh(req({ [REFRESH_COOKIE]: "old" }), r)).rejects.toThrow("expired");
    expect(r.clearCookie).toHaveBeenCalledWith(REFRESH_COOKIE, expect.objectContaining({ path: "/api/v1/auth" }));
  });

  it("logs out using the cookie and clears it", async () => {
    const r = res();
    await controller.logout(req({ [REFRESH_COOKIE]: "tok" }), r);
    expect(service.logout).toHaveBeenCalledWith("tok");
    expect(r.clearCookie).toHaveBeenCalled();
  });

  it("uses a separate cookie and requires a staff role for admin-console logins", async () => {
    const r = res();
    await controller.login({ identifier: "a@b.in", password: "x" }, req({}, { "x-client-platform": "AyurSetu-Admin" }), r);
    expect(service.login).toHaveBeenCalledWith(expect.anything(), expect.anything(), { requireAdminRole: true });
    expect(r.cookie.mock.calls[0][0]).toBe(ADMIN_REFRESH_COOKIE);
  });

  it("does not let an admin logout touch the storefront session", async () => {
    const r = res();
    await controller.logout(req({ [REFRESH_COOKIE]: "web", [ADMIN_REFRESH_COOKIE]: "admin" }, { "x-client-platform": "AyurSetu-Admin" }), r);
    expect(service.logout).toHaveBeenCalledWith("admin");
    expect(r.clearCookie).toHaveBeenCalledWith(ADMIN_REFRESH_COOKIE, expect.anything());
  });
});
