import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { AdminService } from "./admin.service";

@ApiTags("Admin")
@Controller("admin")
export class AdminController {
  constructor(private readonly Service: AdminService) {}

  @Get()
  @ApiOperation({ summary: "Get all admin records" })
  findAll(): string {
    return this.Service.findAll();
  }
}
