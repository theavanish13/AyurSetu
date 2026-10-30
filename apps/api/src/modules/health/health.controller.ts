import { Controller, Get } from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { HealthService, HealthCheckResult } from "./health.service";
import { Public } from "../../common/decorators/public.decorator";

@ApiTags("Health")
@Controller("health")
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  @Public()
  @ApiOperation({ summary: "Application and infrastructure health check" })
  @ApiResponse({
    status: 200,
    description: "System health status successfully retrieved",
  })
  async getHealth(): Promise<HealthCheckResult> {
    return this.healthService.check();
  }
}
