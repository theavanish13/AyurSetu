import { Injectable } from "@nestjs/common";

@Injectable()
export class RolesService {
  findAll(): string {
    return "Roles service initialized";
  }
}
