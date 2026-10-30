import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { PermissionsService } from "./permissions.service";

@ApiTags("Permissions")
@Controller("permissions")
export class PermissionsController {
  constructor(private readonly Service: PermissionsService) {}

  @Get()
  @ApiOperation({ summary: "Get all permissions records" })
  findAll(): string {
    return this.Service.findAll();
  }
}
