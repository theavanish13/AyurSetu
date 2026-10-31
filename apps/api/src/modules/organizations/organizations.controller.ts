import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse } from "@nestjs/swagger";
import { OrganizationsService } from "./organizations.service";

@ApiTags("Organizations")
@Controller("organizations")
export class OrganizationsController {
  constructor(private readonly Service: OrganizationsService) {}

  @Get()
  @ApiOperation({ summary: "Get all organizations records" })
  @ApiResponse({ status: 200, description: "Organizations retrieved successfully" })
  findAll(): string {
    return this.Service.findAll();
  }
}
