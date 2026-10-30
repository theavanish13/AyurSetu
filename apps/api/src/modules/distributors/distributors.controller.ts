import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { DistributorsService } from "./distributors.service";

@ApiTags("Distributors")
@Controller("distributors")
export class DistributorsController {
  constructor(private readonly Service: DistributorsService) {}

  @Get()
  @ApiOperation({ summary: "Get all distributors records" })
  findAll(): string {
    return this.Service.findAll();
  }
}
