import { Injectable } from "@nestjs/common";

@Injectable()
export class CasesService {
  findAll(): string {
    return "Cases service initialized";
  }
}
