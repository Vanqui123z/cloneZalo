import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { DbModule } from '../db/db.module';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [DbModule,
    JwtModule.register({
    secret: process.env.JWT_SECRET || 'DEV_SECRET',
    signOptions: {
      expiresIn: '15m',
    },
  }),],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule { }
