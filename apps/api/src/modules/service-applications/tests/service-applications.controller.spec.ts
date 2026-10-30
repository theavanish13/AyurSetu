import { Test, TestingModule } from "@nestjs/testing";
import { ServiceApplicationsController } from "../service-applications.controller";
import { ServiceApplicationsService } from "../service-applications.service";

describe("ServiceApplicationsController", () => {
  let controller: ServiceApplicationsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ServiceApplicationsController],
      providers: [ServiceApplicationsService],
    }).compile();

    controller = module.get<ServiceApplicationsController>(
      ServiceApplicationsController,
    );
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });
});
