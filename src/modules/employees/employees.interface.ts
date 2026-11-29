import { z } from 'zod';
import {
  getEmployeesQuerySchema,
  createEmployeeSchema,
  updateEmployeeStatusSchema,
} from './employees.validations';

export type GetEmployeesQueryDto = z.infer<typeof getEmployeesQuerySchema>;
export type CreateEmployeeDto = z.infer<typeof createEmployeeSchema>;
export type UpdateEmployeeStatusDto = z.infer<typeof updateEmployeeStatusSchema>;
