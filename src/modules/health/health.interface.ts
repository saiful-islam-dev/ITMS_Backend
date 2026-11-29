export interface HealthCheckData {
  status: string;
  services: {
    database: {
      status: string;
      type: string;
    };
    api: {
      status: string;
      uptimeSeconds: number;
      environment: string;
    };
  };
  system: {
    nodeVersion: string;
    memoryUsageMb: {
      rss: number;
      heapUsed: number;
      heapTotal: number;
    };
  };
}
