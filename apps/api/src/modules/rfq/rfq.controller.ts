import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { RfqService } from "./rfq.service";

@ApiTags("Rfq")
@Controller("rfq")
export class RfqController {
  constructor(private readonly Service: RfqService) {}

  @Get()
  @ApiOperation({ summary: "Get all rfq records" })
  findAll(): string {
    return this.Service.findAll();
  }
}
