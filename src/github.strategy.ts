import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy } from "passport-github2";

@Injectable()
export class GithubStrategy extends PassportStrategy(Strategy, 'github') {
  // constructor() {
  //   super({
  //     clientID: "",
  //     clientSecret: "",
  //     callbackURL: "http://localhost:3000/auth/github/callback",
  //     scope: ['user:email'],
  //   });
  // }

  async validate(accessToken: string, refreshToken: string, profile: any) {
    const { username, photos, emails } = profile;
    return {
      username,
      email: emails?.[0]?.value || null,
      picture: photos?.[0]?.value || null,
      accessToken,
    };
  }
}
