import { Request, Response } from 'express';
import { TicketsService } from './tickets.services';
import { sendSuccessResponse, sendPaginatedResponse } from '../../utils/response.util';
import catchAsync from '../../utils/catchAsync';

export class TicketsController {
  constructor(private readonly ticketsService = new TicketsService()) {}

  public createTicket = catchAsync(async (req: Request, res: Response): Promise<void> => {
    const ticket = await this.ticketsService.createTicket(req.body);
    sendSuccessResponse({
      res,
      statusCode: 201,
      message: `Support incident ${ticket.ticketNumber} created successfully`,
      data: ticket,
    });
  });

  public updateStatus = catchAsync(async (req: Request, res: Response): Promise<void> => {
    const ticketId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const updated = await this.ticketsService.updateStatus(ticketId, req.body.status);
    sendSuccessResponse({
      res,
      statusCode: 200,
      message: `Ticket status updated to ${req.body.status}`,
      data: updated,
    });
  });

  public getTickets = catchAsync(async (req: Request, res: Response): Promise<void> => {
    const { data, totalItems } = await this.ticketsService.getTickets(req.query as any);
    sendPaginatedResponse({
      res,
      data,
      page: Number(req.query.page) || 1,
      limit: Number(req.query.limit) || 10,
      totalItems,
      message: 'Support tickets retrieved successfully',
    });
  });
}
