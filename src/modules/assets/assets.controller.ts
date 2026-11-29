import { Request, Response } from 'express';
import { AssetsService } from './assets.services';
import { sendSuccessResponse, sendPaginatedResponse } from '../../utils/response.util';
import { BadRequestError } from '../../errors/app.error';
import catchAsync from '../../utils/catchAsync';

export class AssetsController {
  constructor(private readonly assetsService = new AssetsService()) {}

  public registerAsset = catchAsync(async (req: Request, res: Response): Promise<void> => {
    const newAsset = await this.assetsService.registerAsset(req.body);
    sendSuccessResponse({
      res,
      statusCode: 201,
      message: `Hardware asset ${newAsset.assetTag} successfully registered into fleet ledger`,
      data: newAsset,
    });
  });

  public getAssets = catchAsync(async (req: Request, res: Response): Promise<void> => {
    const { data, totalItems } = await this.assetsService.getAssets(req.query as any);
    sendPaginatedResponse({
      res,
      data,
      page: Number(req.query.page) || 1,
      limit: Number(req.query.limit) || 10,
      totalItems,
      message: 'Hardware assets retrieved successfully',
    });
  });

  public uploadChallan = catchAsync(async (req: Request, res: Response): Promise<void> => {
    if (!req.file) {
      throw new BadRequestError('Please provide a file attachment (PDF or image challan)');
    }

    const fileData = {
      filename: req.file.filename,
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      sizeBytes: req.file.size,
      fileUrl: `/uploads/challans/${req.file.filename}`,
      uploadedAt: new Date().toISOString(),
    };

    sendSuccessResponse({
      res,
      statusCode: 200,
      message: 'Delivery invoice/challan uploaded successfully',
      data: fileData,
    });
  });

  public pingAsset = catchAsync(async (req: Request, res: Response): Promise<void> => {
    const assetId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const result = await this.assetsService.pingAsset(assetId);
    sendSuccessResponse({
      res,
      statusCode: 200,
      message: 'Asset network ICMP ping check executed successfully',
      data: result,
    });
  });
}
