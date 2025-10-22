import { Controller, UseGuards, HttpCode } from '@nestjs/common';
import { AuthService } from './auth.service';
import { Post, Request } from '@nestjs/common';
import { LocalAuthGuard } from './guards/local-auth/local-auth.guard';
import { RefreshAuthGuard } from './guards/refresh-auth/refresh-auth.guard';
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @HttpCode(200)
  @UseGuards(LocalAuthGuard)
  async login(@Request() req) {
    return this.authService.login(req.user.id);
    
  }

  @Post('refresh')
  @HttpCode(200)
  @UseGuards(RefreshAuthGuard)
  async refresh(@Request() req) {
    const token   = this.authService.refresh(req.user.id);
    return {id:req.user.id,token}
  }

}
