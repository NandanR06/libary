import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import { PasswordUtility } from '../common/utility/password.utility.js';
import { JwtUtility } from '../common/utility/jwt.utility.js';

@Module({
  imports: [
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: '15m' },
      }),
    }),
  ],
  providers: [AuthService, PasswordUtility, JwtUtility],
  controllers: [AuthController],
  exports: [JwtModule, PasswordUtility, JwtUtility],
})
export class AuthModule { }
