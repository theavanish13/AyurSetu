import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse } from "@nestjs/swagger";
import { CasesService } from "./cases.service";

@ApiTags("Cases")
@Controller("cases")
export class CasesController {
  constructor(private readonly Service: CasesService) {}

  @Get()
  @ApiOperation({ summary: "Get all cases records" })
  @ApiResponse({ status: 200, description: "Cases records retrieved successfully" })
  findAll(): string {
    return this.Service.findAll();
  }
}
