import { Test, TestingModule } from "@nestjs/testing";
import { CategoriesController } from "../categories.controller";
import { CategoriesService } from "../categories.service";
import { JwtAuthGuard } from "../../auth/jwt-auth.guard";

describe("CategoriesController", () => {
  let controller: CategoriesController;
  const mockCategoriesService = {
    findAll: jest.fn().mockResolvedValue([]),
    findBySlug: jest.fn().mockResolvedValue({ slug: "ayurvedic-medicines" }),
    listAdmin: jest.fn().mockResolvedValue({ items: [], counts: { all: 0, active: 0, inactive: 0 } }),
    create: jest.fn().mockResolvedValue({ id: "new-cat" }),
    update: jest.fn().mockResolvedValue({ id: "new-cat" }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CategoriesController],
      providers: [{ provide: CategoriesService, useValue: mockCategoriesService }],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<CategoriesController>(CategoriesController);
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });

  it("delegates admin list, create and update to the service", async () => {
    await controller.listAdmin();
    await controller.create({ title: "New Cat" });
    await controller.update("new-cat", { isActive: false });
    expect(mockCategoriesService.listAdmin).toHaveBeenCalled();
    expect(mockCategoriesService.create).toHaveBeenCalledWith({ title: "New Cat" });
    expect(mockCategoriesService.update).toHaveBeenCalledWith("new-cat", { isActive: false });
  });
});
