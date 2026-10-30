import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { AuthService } from "./auth.service";

@ApiTags("Auth")
@Controller("auth")
export class AuthController {
  constructor(private readonly Service: AuthService) {}

  @Get()
  @ApiOperation({ summary: "Get all auth records" })
  findAll(): string {
    return this.Service.findAll();
  }
}
