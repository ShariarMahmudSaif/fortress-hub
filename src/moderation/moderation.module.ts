import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ModerationService } from "./moderation.service";
import { ModerationController } from "./moderation.controller";
import { ModerationEntity } from "./entities/moderation.entity";

@Module({
  imports: [TypeOrmModule.forFeature([ModerationEntity])],
  controllers: [ModerationController],
  providers: [ModerationService],
  exports: [ModerationService],
})
export class ModerationModule {}
