export const ASSET_STATUSES = [
  'ACTIVE',
  'MAINTENANCE',
  'OFFLINE',
  'STORAGE',
  'active',
  'maintenance',
  'offline',
  'storage',
] as const;

export const ALLOWED_CHALLAN_EXTENSIONS = ['.pdf', '.jpg', '.jpeg', '.png'] as const;

export const MAX_CHALLAN_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10MB
