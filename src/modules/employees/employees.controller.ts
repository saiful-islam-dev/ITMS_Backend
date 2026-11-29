import { Request, Response } from 'express';
import { EmployeesService } from './employees.services';
import { sendSuccessResponse, sendPaginatedResponse } from '../../utils/response.util';
import catchAsync from '../../utils/catchAsync';

export class EmployeesController {
  constructor(private readonly employeesService = new EmployeesService()) {}

  public getEmployees = catchAsync(async (req: Request, res: Response): Promise<void> => {
    const { data, totalItems } = await this.employeesService.getEmployees(req.query as any);
    sendPaginatedResponse({
      res,
      data,
      page: Number(req.query.page) || 1,
      limit: Number(req.query.limit) || 8,
      totalItems,
      message: 'Employees retrieved successfully',
    });
  });

  public getMetrics = catchAsync(async (_req: Request, res: Response): Promise<void> => {
    const metrics = await this.employeesService.getMetrics();
    sendSuccessResponse({
      res,
      statusCode: 200,
      message: 'Employee aggregate metrics retrieved successfully',
      data: metrics,
    });
  });

  public createEmployee = catchAsync(async (req: Request, res: Response): Promise<void> => {
    const newEmployee = await this.employeesService.createEmployee(req.body);
    sendSuccessResponse({
      res,
      statusCode: 201,
      message: 'Employee provisioned successfully in directory',
      data: newEmployee,
    });
  });

  public updateStatus = catchAsync(async (req: Request, res: Response): Promise<void> => {
    const employeeId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const updated = await this.employeesService.updateStatus(employeeId, req.body.status);
    sendSuccessResponse({
      res,
      statusCode: 200,
      message: `Employee status updated to ${req.body.status}`,
      data: updated,
    });
  });

  public exportCsv = catchAsync(async (req: Request, res: Response): Promise<void> => {
    const csv = await this.employeesService.exportCsv(req.query as any);
    const timestamp = new Date().toISOString().slice(0, 10);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="apex_garments_employee_directory_${timestamp}.csv"`
    );
    res.status(200).send(csv);
  });
}
