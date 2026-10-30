import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { NotificationsService } from "./notifications.service";

@ApiTags("Notifications")
@Controller("notifications")
export class NotificationsController {
  constructor(private readonly Service: NotificationsService) {}

  @Get()
  @ApiOperation({ summary: "Get all notifications records" })
  findAll(): string {
    return this.Service.findAll();
  }
}
