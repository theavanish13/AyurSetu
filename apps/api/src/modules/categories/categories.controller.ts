import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { CategoriesService } from "./categories.service";

@ApiTags("Categories")
@Controller("categories")
export class CategoriesController {
  constructor(private readonly Service: CategoriesService) {}

  @Get()
  @ApiOperation({ summary: "Get all categories records" })
  findAll(): string {
    return this.Service.findAll();
  }
}
