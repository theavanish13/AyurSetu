import { Injectable } from "@nestjs/common";

@Injectable()
export class NotificationsService {
  findAll(): string {
    return "Notifications service initialized";
  }
}
