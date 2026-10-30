import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { ServiceApplicationsService } from "./service-applications.service";

@ApiTags("ServiceApplications")
@Controller("service-applications")
export class ServiceApplicationsController {
  constructor(private readonly Service: ServiceApplicationsService) {}

  @Get()
  @ApiOperation({ summary: "Get all service-applications records" })
  findAll(): string {
    return this.Service.findAll();
  }
}
