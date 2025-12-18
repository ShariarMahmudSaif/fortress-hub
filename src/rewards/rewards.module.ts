import { Module } from "@nestjs/common";
import { CqrsModule } from "@nestjs/cqrs";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Reward } from "./entities/reward.entity";
import { RewardsController } from "./rewards.controller";
import { RewardsService } from "./rewards.service";
import { CreateRewardHandler } from "./commands/create-reward.handler";
import { RewardEarnedHandler } from "./events/reward-earned.handler";

@Module({
  imports: [CqrsModule, TypeOrmModule.forFeature([Reward])],
  controllers: [RewardsController],
  providers: [RewardsService, CreateRewardHandler, RewardEarnedHandler],
})
export class RewardsModule {}
