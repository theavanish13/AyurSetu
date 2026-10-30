import { Injectable } from "@nestjs/common";

@Injectable()
export class SupportService {
  findAll(): string {
    return "Support service initialized";
  }
}
