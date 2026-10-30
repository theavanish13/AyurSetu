import { Injectable } from "@nestjs/common";

@Injectable()
export class OrganizationsService {
  findAll(): string {
    return "Organizations service initialized";
  }
}
