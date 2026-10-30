import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { RegulatoryService } from "./regulatory.service";

@ApiTags("Regulatory")
@Controller("regulatory")
export class RegulatoryController {
  constructor(private readonly Service: RegulatoryService) {}

  @Get()
  @ApiOperation({ summary: "Get all regulatory records" })
  findAll(): string {
    return this.Service.findAll();
  }
}
