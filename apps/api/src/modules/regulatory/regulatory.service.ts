import { Injectable } from "@nestjs/common";

@Injectable()
export class RegulatoryService {
  findAll(): string {
    return "Regulatory service initialized";
  }
}
