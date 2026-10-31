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
      create: jest.fn().mockResolvedValue({ id: 'new-prod-id', slug: 'brahmi-vati' }),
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

  it("should create a new product under category", async () => {
    const dto: any = {
      categoryId: 'ayurvedic-medicines',
      title: 'Brahmi Vati Gold Standard',
      ayurvedicName: 'Brahmi Vati Suvarna Yukta',
      retailMrp: 450,
      sellingPrice: 399,
    };
    const res = await controller.create(dto);
    expect(res).toEqual({ id: 'new-prod-id', slug: 'brahmi-vati' });
  });
});
