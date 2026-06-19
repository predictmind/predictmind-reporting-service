import { Module } from "@nestjs/common";
import { HealthController } from "./health/health.controller";
import { ReportingController } from "./reporting/reporting.controller";

@Module({
  imports: [],
  controllers: [HealthController, ReportingController],
  providers: [],
})
export class AppModule {}