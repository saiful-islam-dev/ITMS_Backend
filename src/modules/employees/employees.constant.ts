export const EMPLOYEE_STATUSES = [
  'ACTIVE',
  'ON_CALL',
  'LEAVE',
  'SUSPENDED',
  'OFFBOARDING',
  'active',
  'on_call',
  'leave',
  'suspended',
  'offboarding',
] as const;

export const EMPLOYEE_TABS = ['all', 'supervisors', 'corporate', 'it_systems'] as const;

export const DEFAULT_EMPLOYEE_PAGE_SIZE = 8;
