import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse } from "@nestjs/swagger";
import { RfqService } from "./rfq.service";

@ApiTags("Rfq")
@Controller("rfq")
export class RfqController {
  constructor(private readonly Service: RfqService) {}

  @Get()
  @ApiOperation({ summary: "Get all rfq records" })
  @ApiResponse({ status: 200, description: "RFQ records retrieved successfully" })
  findAll(): string {
    return this.Service.findAll();
  }
}
