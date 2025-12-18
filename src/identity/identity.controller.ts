import { Controller, Post, Body, UseGuards } from "@nestjs/common";
import { IdentityService } from "./identity.service";
import { JwtAuthGuard } from "./jwt-auth.guard";

@Controller("identity")
export class IdentityController {
  constructor(private readonly identityService: IdentityService) {}

  @Post("register")
  async register(
    @Body() body: { username: string; email: string; password: string },
  ) {
    return this.identityService.createUser(
      body.username,
      body.email,
      body.password,
    );
  }

  @Post("login")
  async login(@Body() body: { email: string; password: string }) {
    const user = await this.identityService.findUserByEmail(body.email);
    if (
      user &&
      (await this.identityService.validatePassword(
        body.password,
        user.password,
      ))
    ) {
      // Generate JWT token
      return { token: "jwt-token-here" }; // Placeholder
    }
    return { error: "Invalid credentials" };
  }

  @UseGuards(JwtAuthGuard)
  @Post("profile")
  getProfile() {
    return { message: "Profile data" };
  }
}
