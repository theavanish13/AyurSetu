import { Injectable } from "@nestjs/common";

@Injectable()
export class ManufacturersService {
  findAll(): string {
    return "Manufacturers service initialized";
  }
}
