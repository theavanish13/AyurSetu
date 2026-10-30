import { Test, TestingModule } from "@nestjs/testing";
import { HealthController } from "../health.controller";
import { HealthService } from "../health.service";
import { PrismaService } from "../../../database/prisma.service";

describe("HealthController", () => {
  let healthController: HealthController;

  beforeEach(async () => {
    const mockPrismaService = {
      $queryRaw: jest.fn().mockResolvedValue([{ 1: 1 }]),
    };

    const moduleRef: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [
        HealthService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    healthController = moduleRef.get<HealthController>(HealthController);
  });

  it("should return health check status", async () => {
    const result = await healthController.getHealth();
    expect(result).toBeDefined();
    expect(result.services.api.status).toBe("up");
    expect(result.services.database.status).toBe("up");
  });
});
