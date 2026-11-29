import { z } from 'zod';
import { registerAssetSchema, getAssetsQuerySchema } from './assets.validations';

export type RegisterAssetDto = z.infer<typeof registerAssetSchema>;
export type GetAssetsQueryDto = z.infer<typeof getAssetsQuerySchema>;
