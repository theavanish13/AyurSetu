import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse } from "@nestjs/swagger";
import { PermissionsService } from "./permissions.service";

@ApiTags("Permissions")
@Controller("permissions")
export class PermissionsController {
  constructor(private readonly Service: PermissionsService) {}

  @Get()
  @ApiOperation({ summary: "Get all permissions records" })
  @ApiResponse({ status: 200, description: "Permissions retrieved successfully" })
  findAll(): string {
    return this.Service.findAll();
  }
}
