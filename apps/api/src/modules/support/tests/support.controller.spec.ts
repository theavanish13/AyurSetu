import { Test, TestingModule } from "@nestjs/testing";
import { SupportController } from "../support.controller";
import { SupportService } from "../support.service";
import { JwtAuthGuard } from "../../auth/jwt-auth.guard";

describe("SupportController", () => {
  let controller: SupportController;
  const service = {
    createEnquiry: jest.fn().mockResolvedValue({ success: true, referenceNumber: "AS-ENQ-2026-1234" }),
    findAllAdmin: jest.fn().mockResolvedValue({ items: [], counts: { all: 0 }, meta: { total: 0 } }),
    updateEnquiry: jest.fn().mockResolvedValue({ id: "e1", status: "RESOLVED" }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SupportController],
      providers: [{ provide: SupportService, useValue: service }],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<SupportController>(SupportController);
  });

  it("should record a contact enquiry", async () => {
    const res = await controller.createEnquiry({} as any);
    expect(res.referenceNumber).toBe("AS-ENQ-2026-1234");
  });

  it("should assign updates to the authenticated user", async () => {
    await controller.updateEnquiry("e1", { assignToMe: true }, { id: "admin-1" } as any);
    expect(service.updateEnquiry).toHaveBeenCalledWith("e1", { assignToMe: true }, "admin-1");
  });
});
