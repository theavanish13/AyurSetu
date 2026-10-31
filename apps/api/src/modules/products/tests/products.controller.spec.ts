import { Test, TestingModule } from "@nestjs/testing";
import { ProductsController } from "../products.controller";
import { ProductsService } from "../products.service";

describe("ProductsController", () => {
  let controller: ProductsController;

  beforeEach(async () => {
    const mockProductsService = {
      findAll: jest.fn().mockResolvedValue({ products: [], meta: { total: 0 } }),
      findBySlug: jest.fn().mockResolvedValue({ slug: 'ashwagandha-capsules' }),
      findAllAdmin: jest.fn().mockResolvedValue({ items: [], meta: { total: 0 } }),
      updateStatus: jest.fn().mockResolvedValue({ success: true }),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [
        {
          provide: ProductsService,
          useValue: mockProductsService,
        },
      ],
    }).compile();

    controller = module.get<ProductsController>(ProductsController);
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });
});
