import { Test, TestingModule } from "@nestjs/testing";
import { RegulatoryController } from "../regulatory.controller";
import { RegulatoryService } from "../regulatory.service";

describe("RegulatoryController", () => {
  let controller: RegulatoryController;

  beforeEach(async () => {
    const mockRegulatoryService = {
      findAll: jest.fn().mockReturnValue("Regulatory service initialized"),
      findAllServices: jest.fn().mockResolvedValue([]),
      findServiceBySlug: jest.fn().mockResolvedValue({ id: 'AYU-SRV-MFG', slug: 'manufacturing-licence', title: 'Manufacturing Licence Assistance' }),
      createApplication: jest.fn().mockResolvedValue({ success: true, applicationNumber: 'AYU-APP-2026-001' }),
      trackCase: jest.fn().mockResolvedValue({ caseNumber: 'AS-REG-2026-0312', currentStage: 'QUERY_RECEIVED' }),
      classifyProduct: jest.fn().mockReturnValue({ pathway: 'Likely an Ayurvedic Drug' }),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [RegulatoryController],
      providers: [
        {
          provide: RegulatoryService,
          useValue: mockRegulatoryService,
        },
      ],
    }).compile();

    controller = module.get<RegulatoryController>(RegulatoryController);
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });

  it("should return services", async () => {
    const res = await controller.getServices();
    expect(res).toEqual([]);
  });

  it("should return service by slug", async () => {
    const res = await controller.getServiceBySlug("manufacturing-licence");
    expect(res.slug).toBe("manufacturing-licence");
  });

  it("should classify product", () => {
    const res = controller.classify({
      purpose: "treat",
      basis: "classical",
      use: "oral",
      claims: "yes",
    });
    expect(res.pathway).toBe("Likely an Ayurvedic Drug");
  });
});
