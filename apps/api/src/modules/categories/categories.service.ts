import { Injectable } from "@nestjs/common";

@Injectable()
export class CategoriesService {
  findAll(): string {
    return "Categories service initialized";
  }
}
