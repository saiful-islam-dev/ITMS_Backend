import { Role } from '../../constants/roles.enum';

export const AUTH_CONSTANTS = {
  MIN_PASSWORD_LENGTH: 8,
  DEFAULT_ROLE: Role.FIELD_TECH,
} as const;
