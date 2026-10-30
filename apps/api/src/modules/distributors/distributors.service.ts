import { Injectable } from "@nestjs/common";

@Injectable()
export class DistributorsService {
  findAll(): string {
    return "Distributors service initialized";
  }
}
