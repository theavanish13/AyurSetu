import { Injectable } from "@nestjs/common";

@Injectable()
export class RfqService {
  findAll(): string {
    return "Rfq service initialized";
  }
}
