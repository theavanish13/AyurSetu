import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { CasesService } from "./cases.service";

@ApiTags("Cases")
@Controller("cases")
export class CasesController {
  constructor(private readonly Service: CasesService) {}

  @Get()
  @ApiOperation({ summary: "Get all cases records" })
  findAll(): string {
    return this.Service.findAll();
  }
}
