import { Controller, Get } from "@nestjs/common";

// Reporting, exports and analytics
@Controller("reporting")
export class ReportingController {
  @Get()
  info(): { service: string; description: string } {
    return {
      service: "reporting",
      description: "Reporting, exports and analytics",
    };
  }
}