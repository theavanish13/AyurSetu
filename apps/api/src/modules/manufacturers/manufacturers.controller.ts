import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { ManufacturersService } from "./manufacturers.service";

@ApiTags("Manufacturers")
@Controller("manufacturers")
export class ManufacturersController {
  constructor(private readonly Service: ManufacturersService) {}

  @Get()
  @ApiOperation({ summary: "Get all manufacturers records" })
  findAll(): string {
    return this.Service.findAll();
  }
}
