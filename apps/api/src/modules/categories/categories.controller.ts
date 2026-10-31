import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse } from "@nestjs/swagger";
import { CategoriesService } from "./categories.service";

@ApiTags("Categories")
@Controller("categories")
export class CategoriesController {
  constructor(private readonly Service: CategoriesService) {}

  @Get()
  @ApiOperation({ summary: "Get all categories records" })
  @ApiResponse({ status: 200, description: "Categories retrieved successfully" })
  findAll(): string {
    return this.Service.findAll();
  }
}
