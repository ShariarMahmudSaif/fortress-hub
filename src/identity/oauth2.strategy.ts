import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy } from "passport-oauth2";

@Injectable()
export class OAuth2Strategy extends PassportStrategy(Strategy, "oauth2") {
  constructor() {
    super({
      authorizationURL: "https://provider.com/oauth/authorize",
      tokenURL: "https://provider.com/oauth/token",
      clientID: process.env.OAUTH_CLIENT_ID,
      clientSecret: process.env.OAUTH_CLIENT_SECRET,
      callbackURL: "http://localhost:3000/auth/oauth2/callback",
    });
  }

  async validate(accessToken: string, refreshToken: string, profile: any) {
    // Validate and return user
    return { userId: profile.id, username: profile.username };
  }
}
