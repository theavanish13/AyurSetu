import { Injectable } from "@nestjs/common";

@Injectable()
export class DocumentsService {
  findAll(): string {
    return "Documents service initialized";
  }
}
