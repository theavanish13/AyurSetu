import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { UsersService } from "./users.service";

@ApiTags("Users")
@Controller("users")
export class UsersController {
  constructor(private readonly Service: UsersService) {}

  @Get()
  @ApiOperation({ summary: "Get all users records" })
  findAll(): string {
    return this.Service.findAll();
  }
}
