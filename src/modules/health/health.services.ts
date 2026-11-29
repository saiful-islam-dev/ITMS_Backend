import { checkDatabaseConnection } from '../../database/prisma.client';
import { HEALTH_STATUS } from './health.constant';
import { HealthCheckData } from './health.interface';

export class HealthService {
  public async getHealthStatus(): Promise<{ isDbConnected: boolean; healthData: HealthCheckData }> {
    const isDbConnected = await checkDatabaseConnection();
    const uptimeSeconds = process.uptime();
    const memoryUsage = process.memoryUsage();

    const healthData: HealthCheckData = {
      status: isDbConnected ? HEALTH_STATUS.HEALTHY : HEALTH_STATUS.DEGRADED,
      services: {
        database: {
          status: isDbConnected ? HEALTH_STATUS.CONNECTED : HEALTH_STATUS.DISCONNECTED,
          type: 'PostgreSQL 16+',
        },
        api: {
          status: HEALTH_STATUS.OPERATIONAL,
          uptimeSeconds: Math.floor(uptimeSeconds),
          environment: process.env.NODE_ENV || 'development',
        },
      },
      system: {
        nodeVersion: process.version,
        memoryUsageMb: {
          rss: Math.round(memoryUsage.rss / (1024 * 1024)),
          heapUsed: Math.round(memoryUsage.heapUsed / (1024 * 1024)),
          heapTotal: Math.round(memoryUsage.heapTotal / (1024 * 1024)),
        },
      },
    };

    return { isDbConnected, healthData };
  }
}
