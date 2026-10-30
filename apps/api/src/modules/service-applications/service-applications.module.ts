import { Module } from "@nestjs/common";
import { ServiceApplicationsController } from "./service-applications.controller";
import { ServiceApplicationsService } from "./service-applications.service";

@Module({
  controllers: [ServiceApplicationsController],
  providers: [ServiceApplicationsService],
  exports: [ServiceApplicationsService],
})
export class ServiceApplicationsModule {}
