import { Request, Response } from 'express';
import { FacilitiesService } from './facilities.services';
import { sendSuccessResponse } from '../../utils/response.util';
import catchAsync from '../../utils/catchAsync';

export class FacilitiesController {
  constructor(private readonly facilitiesService = new FacilitiesService()) {}

  public getFacilities = catchAsync(async (req: Request, res: Response): Promise<void> => {
    const facilities = await this.facilitiesService.getFacilities(req.query as any);
    sendSuccessResponse({
      res,
      statusCode: 200,
      message: 'Facilities and network health telemetry retrieved successfully',
      data: facilities,
    });
  });

  public pingAll = catchAsync(async (_req: Request, res: Response): Promise<void> => {
    const pingResult = await this.facilitiesService.pingAll();
    sendSuccessResponse({
      res,
      statusCode: 200,
      message: 'Global SD-WAN mesh ping test executed across all campuses',
      data: pingResult,
    });
  });

  public getThermals = catchAsync(async (req: Request, res: Response): Promise<void> => {
    const facilityId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const thermals = await this.facilitiesService.getThermals(facilityId);
    sendSuccessResponse({
      res,
      statusCode: 200,
      message: 'Facility environmental and thermal sensor diagnostics retrieved',
      data: thermals,
    });
  });
}
