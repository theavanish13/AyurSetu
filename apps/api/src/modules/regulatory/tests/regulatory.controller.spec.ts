import { Test, TestingModule } from "@nestjs/testing";
import { RegulatoryController } from "../regulatory.controller";
import { RegulatoryService } from "../regulatory.service";

describe("RegulatoryController", () => {
  let controller: RegulatoryController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RegulatoryController],
      providers: [RegulatoryService],
    }).compile();

    controller = module.get<RegulatoryController>(RegulatoryController);
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });
});
