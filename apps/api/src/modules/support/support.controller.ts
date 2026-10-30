import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { SupportService } from "./support.service";

@ApiTags("Support")
@Controller("support")
export class SupportController {
  constructor(private readonly Service: SupportService) {}

  @Get()
  @ApiOperation({ summary: "Get all support records" })
  findAll(): string {
    return this.Service.findAll();
  }
}
