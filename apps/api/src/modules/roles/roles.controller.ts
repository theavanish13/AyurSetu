import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse } from "@nestjs/swagger";
import { RolesService } from "./roles.service";

@ApiTags("Roles")
@Controller("roles")
export class RolesController {
  constructor(private readonly Service: RolesService) {}

  @Get()
  @ApiOperation({ summary: "Get all roles records" })
  @ApiResponse({ status: 200, description: "Roles retrieved successfully" })
  findAll(): string {
    return this.Service.findAll();
  }
}
