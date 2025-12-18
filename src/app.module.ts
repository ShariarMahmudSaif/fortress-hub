import { Module } from "@nestjs/common";
import { CqrsModule } from "@nestjs/cqrs";
import { TypeOrmModule } from "@nestjs/typeorm";
import { IdentityModule } from "./identity/identity.module";
import { RewardsModule } from "./rewards/rewards.module";
import { MediaModule } from "./media/media.module";
import { ModerationModule } from "./moderation/moderation.module";
import { SecurityModule } from "./security/security.module";
import { LlmModule } from "./llm/llm.module";
import { AutoFixModule } from "./auto-fix/auto-fix.module";

@Module({
  imports: [
    CqrsModule,
    TypeOrmModule.forRoot({
      type: "postgres",
      host: process.env.DB_HOST || "localhost",
      port: parseInt(process.env.DB_PORT) || 5432,
      username: process.env.DB_USERNAME || "user",
      password: process.env.DB_PASSWORD || "password",
      database: process.env.DB_DATABASE || "community_hub",
      autoLoadEntities: true,
      synchronize: true, // For development; disable in production
    }),
    IdentityModule,
    RewardsModule,
    MediaModule,
    ModerationModule,
    SecurityModule,
    LlmModule,
    AutoFixModule,
  ],
})
export class AppModule {}
