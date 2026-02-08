import { Body, Controller, Get, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from 'src/DTO/loginDTO';
import { SetPasswordDto } from 'src/DTO/SetPasswordDto';

@Controller('api/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }
  @Get()
  getAll() {
    return this.authService.findAll();
  }

  @Post('login')
  checkLogin(@Body() loginDto: LoginDto) {
    return this.authService.checkLogin(loginDto);
  }
  @Post('register')
  register(@Body() dto: SetPasswordDto) {
  return this.authService.setPassword(dto);
  }
  @Post('logout')
  logout(@Body() body: { userId: string }) {
    return this.authService.logout(body.userId);
  }
  @Post('verify-otp')
  verifyOtp(@Body() otp: { idToken: string }) {
    return this.authService.verifyOtp(otp.idToken);
  }

}
