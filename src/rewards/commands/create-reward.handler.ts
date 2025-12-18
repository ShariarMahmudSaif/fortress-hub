import { CommandHandler, EventBus, ICommandHandler } from "@nestjs/cqrs";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateRewardCommand } from "./create-reward.command";
import { Reward } from "../entities/reward.entity";
import { RewardEarnedEvent } from "../events/reward-earned.event";

@CommandHandler(CreateRewardCommand)
export class CreateRewardHandler implements ICommandHandler<CreateRewardCommand> {
  constructor(
    @InjectRepository(Reward)
    private rewardRepository: Repository<Reward>,
    private eventBus: EventBus,
  ) {}

  async execute(command: CreateRewardCommand) {
    const { userId, type, amount } = command;
    const reward = this.rewardRepository.create({
      user: { id: userId },
      type,
      amount,
    });
    const savedReward = await this.rewardRepository.save(reward);
    // Publish event
    this.eventBus.publish(new RewardEarnedEvent(userId, type, amount));
    return savedReward;
  }
}
