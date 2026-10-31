import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse } from "@nestjs/swagger";
import { ProductsService } from "./products.service";

@ApiTags("Products")
@Controller("products")
export class ProductsController {
  constructor(private readonly Service: ProductsService) {}

  @Get()
  @ApiOperation({ summary: "Get all products records" })
  @ApiResponse({ status: 200, description: "Products retrieved successfully" })
  findAll(): string {
    return this.Service.findAll();
  }
}
