import { Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class AppService {
  constructor() { }

  async googleLogin(req: any) {
    if (!req.user) {
      throw new UnauthorizedException()
    }

    return { messgae: 'success', data: req.user }
  }

  async githubLogin(req: any) {
    if (!req.user) throw new UnauthorizedException();
    return { provider: 'github', message: "success", data: req.user };
  }

}
