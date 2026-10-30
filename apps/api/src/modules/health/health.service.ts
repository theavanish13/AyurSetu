import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../database/prisma.service";

export interface HealthCheckResult {
  status: "ok" | "degraded";
  timestamp: string;
  uptime: number;
  environment: string;
  services: {
    api: { status: "up" };
    database: { status: "up" | "down" | "unreachable"; message?: string };
  };
}

@Injectable()
export class HealthService {
  constructor(private readonly prisma: PrismaService) {}

  async check(): Promise<HealthCheckResult> {
    let dbStatus: "up" | "down" | "unreachable" = "down";
    let dbMessage: string | undefined;

    try {
      await this.prisma.$queryRaw`SELECT 1`;
      dbStatus = "up";
    } catch (error) {
      dbStatus = "unreachable";
      dbMessage = (error as Error).message;
    }

    const isHealthy = dbStatus === "up";

    return {
      status: isHealthy ? "ok" : "degraded",
      timestamp: new Date().toISOString(),
      uptime: Math.floor(process.uptime()),
      environment: process.env.NODE_ENV || "development",
      services: {
        api: { status: "up" },
        database: {
          status: dbStatus,
          message: dbMessage,
        },
      },
    };
  }
}
