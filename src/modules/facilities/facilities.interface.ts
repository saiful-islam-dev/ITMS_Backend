import { z } from 'zod';
import { getFacilitiesQuerySchema } from './facilities.validations';

export type GetFacilitiesQueryDto = z.infer<typeof getFacilitiesQuerySchema>;
