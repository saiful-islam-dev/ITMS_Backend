import { Request, Response } from 'express';
import { AuthService } from './auth.services';
import { sendSuccessResponse } from '../../utils/response.util';
import { UnauthorizedError } from '../../errors/app.error';
import catchAsync from '../../utils/catchAsync';

export class AuthController {
  constructor(private readonly authService = new AuthService()) { }

  public register = catchAsync(async (req: Request, res: Response): Promise<void> => {
    const result = await this.authService.register(req.body);

    sendSuccessResponse({
      res,
      statusCode: 201,
      message: 'User registered successfully',
      data: result,
    });
  });

  public login = catchAsync(async (req: Request, res: Response): Promise<void> => {
    const result = await this.authService.login(req.body);
    sendSuccessResponse({
      res,
      statusCode: 200,
      message: 'Login successful',
      data: result,
    });
  });

  public refresh = catchAsync(async (req: Request, res: Response): Promise<void> => {
    const result = await this.authService.refreshToken(req.body.refreshToken);
    sendSuccessResponse({
      res,
      statusCode: 200,
      message: 'Token refreshed successfully',
      data: result,
    });
  });

  public getMe = catchAsync(async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw new UnauthorizedError('User session expired');
    }
    const profile = await this.authService.getProfile(req.user.sub);
    sendSuccessResponse({
      res,
      statusCode: 200,
      message: 'User profile retrieved successfully',
      data: profile,
    });
  });
}
