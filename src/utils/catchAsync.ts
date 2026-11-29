import { Request, Response, NextFunction, RequestHandler } from 'express';

/**
 * Higher‑order wrapper that catches async errors and forwards them to Express.
 * Usage in a controller:
 *   public get = catchAsync(async (req, res, next) => { ... });
 */
const catchAsync = (fn: RequestHandler) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await fn(req, res, next);
    } catch (err) {
      next(err);
    }
  };
};

export default catchAsync;
