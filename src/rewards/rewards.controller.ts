import { Controller, Post, Body } from "@nestjs/common";
import { CommandBus } from "@nestjs/cqrs";
import { CreateRewardCommand } from "./commands/create-reward.command";

@Controller("rewards")
export class RewardsController {
  constructor(private readonly commandBus: CommandBus) {}

  @Post()
  async createReward(
    @Body() body: { userId: string; type: string; amount: number },
  ) {
    return this.commandBus.execute(
      new CreateRewardCommand(parseInt(body.userId), body.type, body.amount),
    );
  }
}
