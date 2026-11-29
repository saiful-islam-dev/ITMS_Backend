import { z } from 'zod';
import { registerSchema, loginSchema, refreshTokenSchema } from './auth.validations';

export type RegisterDto = z.infer<typeof registerSchema>;
export type LoginDto = z.infer<typeof loginSchema>;
export type RefreshTokenDto = z.infer<typeof refreshTokenSchema>;
