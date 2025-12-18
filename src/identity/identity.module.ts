import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "./entities/user.entity";
import { IdentityController } from "./identity.controller";
import { IdentityService } from "./identity.service";
import { JwtStrategy } from "./jwt.strategy";
import { OAuth2Strategy } from "./oauth2.strategy";

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || "secret",
      signOptions: { expiresIn: "60m" },
    }),
  ],
  controllers: [IdentityController],
  providers: [IdentityService, JwtStrategy, OAuth2Strategy],
  exports: [IdentityService],
})
export class IdentityModule {}
