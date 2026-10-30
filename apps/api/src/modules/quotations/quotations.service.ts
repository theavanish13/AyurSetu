import { Injectable } from "@nestjs/common";

@Injectable()
export class QuotationsService {
  findAll(): string {
    return "Quotations service initialized";
  }
}
