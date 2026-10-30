import { Injectable } from "@nestjs/common";

@Injectable()
export class ServiceApplicationsService {
  findAll(): string {
    return "ServiceApplications service initialized";
  }
}
