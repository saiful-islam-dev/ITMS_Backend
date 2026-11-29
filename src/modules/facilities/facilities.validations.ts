import { z } from 'zod';
import { FACILITY_CATEGORIES, FACILITY_STATUSES } from './facilities.constant';

export const getFacilitiesQuerySchema = z.object({
  category: z.enum(FACILITY_CATEGORIES).optional().default('all'),
  status: z.enum(FACILITY_STATUSES).optional().default('all'),
});
