import { Request, Response } from 'express';
import { HealthService } from './health.services';
import { sendSuccessResponse } from '../../utils/response.util';
import catchAsync from '../../utils/catchAsync';

export class HealthController {
  constructor(private readonly healthService = new HealthService()) {}

  public checkHealth = catchAsync(async (_req: Request, res: Response): Promise<void> => {
    const { isDbConnected, healthData } = await this.healthService.getHealthStatus();

    sendSuccessResponse({
      res,
      statusCode: isDbConnected ? 200 : 503,
      message: isDbConnected ? 'All systems operational' : 'Database connection degraded',
      data: healthData,
    });
  });
}
