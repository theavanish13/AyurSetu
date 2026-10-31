import { Test, TestingModule } from "@nestjs/testing";
import { ManufacturersController } from "../manufacturers.controller";
import { ManufacturersService } from "../manufacturers.service";
import { JwtAuthGuard } from "../../auth/jwt-auth.guard";

describe("ManufacturersController", () => {
  let controller: ManufacturersController;
  const service = {
    findAll: jest.fn().mockResolvedValue([]),
    createApplication: jest.fn().mockResolvedValue({ success: true, referenceNumber: "AS-MFR-2026-0148", status: "SUBMITTED" }),
    trackApplication: jest.fn().mockResolvedValue({ referenceNumber: "AS-MFR-2026-0148", status: "UNDER_REVIEW" }),
    respondToCorrections: jest.fn().mockResolvedValue({ status: "UNDER_REVIEW" }),
    withdrawApplication: jest.fn().mockResolvedValue({ status: "WITHDRAWN" }),
    findAllAdmin: jest.fn().mockResolvedValue({ items: [], counts: { all: 0 }, meta: { total: 0 } }),
    findOneAdmin: jest.fn().mockResolvedValue({ id: "app-1" }),
    updateStatusAdmin: jest.fn().mockResolvedValue({ id: "app-1", status: "APPROVED" }),
    updateDocumentAdmin: jest.fn().mockResolvedValue({ id: "app-1" }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ManufacturersController],
      providers: [{ provide: ManufacturersService, useValue: service }],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<ManufacturersController>(ManufacturersController);
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });

  it("should submit an application and return a reference", async () => {
    const res = await controller.createApplication({} as any);
    expect(res.referenceNumber).toBe("AS-MFR-2026-0148");
  });

  it("should track an application", async () => {
    const res = await controller.track({ reference: "AS-MFR-2026-0148", contact: "a@b.in" });
    expect(service.trackApplication).toHaveBeenCalledWith({ reference: "AS-MFR-2026-0148", contact: "a@b.in" });
    expect(res.status).toBe("UNDER_REVIEW");
  });

  it("should pass the authenticated reviewer through on admin decisions", async () => {
    await controller.updateStatus("app-1", { status: "APPROVED" } as any, { id: "user-1" } as any);
    expect(service.updateStatusAdmin).toHaveBeenCalledWith("app-1", { status: "APPROVED" }, "user-1");
  });

  it("should list the admin queue", async () => {
    const res = await controller.findAllAdmin({});
    expect(res.items).toEqual([]);
  });
});
