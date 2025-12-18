import { EventsHandler, IEventHandler } from "@nestjs/cqrs";
import { RewardEarnedEvent } from "../events/reward-earned.event";

@EventsHandler(RewardEarnedEvent)
export class RewardEarnedHandler implements IEventHandler<RewardEarnedEvent> {
  async handle(event: RewardEarnedEvent) {
    // Handle the event, e.g., update read model
    console.log(
      `Reward earned: ${event.userId} - ${event.type} - ${event.amount}`,
    );
  }
}
