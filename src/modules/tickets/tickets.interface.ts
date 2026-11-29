import { z } from 'zod';
import {
  createTicketSchema,
  updateTicketStatusSchema,
  getTicketsQuerySchema,
} from './tickets.validations';

export type CreateTicketDto = z.infer<typeof createTicketSchema>;
export type UpdateTicketStatusDto = z.infer<typeof updateTicketStatusSchema>;
export type GetTicketsQueryDto = z.infer<typeof getTicketsQuerySchema>;
