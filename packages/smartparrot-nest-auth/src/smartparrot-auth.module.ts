import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { GoogleStrategy } from './google.strategy.js';
import { JwtStrategy } from './jwt.strategy.js';

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret:      process.env['JWT_SECRET'],
      signOptions: { expiresIn: '7d' },
    }),
  ],
  controllers: [AuthController],
  providers:   [AuthService, GoogleStrategy, JwtStrategy],
  exports:     [AuthService, JwtModule],
})
export class SmartParrotAuthModule {}
