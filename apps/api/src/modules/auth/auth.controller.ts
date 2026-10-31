import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse } from "@nestjs/swagger";
import { AuthService } from "./auth.service";

@ApiTags("Auth")
@Controller("auth")
export class AuthController {
  constructor(private readonly Service: AuthService) {}

  @Get()
  @ApiOperation({ summary: "Get all auth records" })
  @ApiResponse({ status: 200, description: "Auth records retrieved successfully" })
  findAll(): string {
    return this.Service.findAll();
  }
}
