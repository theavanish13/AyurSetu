import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse } from "@nestjs/swagger";
import { QuotationsService } from "./quotations.service";

@ApiTags("Quotations")
@Controller("quotations")
export class QuotationsController {
  constructor(private readonly Service: QuotationsService) {}

  @Get()
  @ApiOperation({ summary: "Get all quotations records" })
  @ApiResponse({ status: 200, description: "Quotations retrieved successfully" })
  findAll(): string {
    return this.Service.findAll();
  }
}
