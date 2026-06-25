import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { OAuthUser, JwtPayload } from './types.js';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  login(user: OAuthUser): string {
    const payload: JwtPayload = {
      sub:     user.providerId,
      email:   user.email,
      name:    user.name,
      picture: user.picture,
    };
    return this.jwtService.sign(payload);
  }
}
