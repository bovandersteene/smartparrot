import { Controller, Get, Req, Res, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import type { Request, Response } from 'express';
import { AuthService } from './auth.service.js';
import type { OAuthUser } from './types.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /** Step 1 — Passport redirects the browser to Google's consent screen */
  @Get('google')
  @UseGuards(AuthGuard('google'))
  googleAuth(): void { /* handled by Passport */ }

  /** Step 2 — Google redirects back here; we issue a JWT and send the user home */
  @Get('google/callback')
  @UseGuards(AuthGuard('google'))
  googleCallback(@Req() req: Request, @Res() res: Response): void {
    const user      = req.user as OAuthUser;
    const token     = this.authService.login(user);
    const frontend  = process.env['FRONTEND_URL'] ?? 'http://localhost:4200';
    const userParam = encodeURIComponent(JSON.stringify(user));

    res.redirect(`${frontend}/auth/callback?token=${token}&user=${userParam}`);
  }
}
