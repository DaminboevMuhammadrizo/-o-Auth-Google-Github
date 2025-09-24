import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AppService } from './app.service';

@Controller("auth")
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get('google')
  @UseGuards(AuthGuard('google'))
  googleAuth(@Req() req) { }

  @Get('google/callback')
  @UseGuards(AuthGuard('google'))
  googleAuthGuard(@Req() req) {
    return this.appService.googleLogin(req);
  }


  @Get('github')
  @UseGuards(AuthGuard('github'))
  async githubAuth(@Req() req) { }

  @Get('github/callback')
  @UseGuards(AuthGuard('github'))
  async githubAuthRedirect(@Req() req) {
    return this.appService.githubLogin(req);
  }
}

