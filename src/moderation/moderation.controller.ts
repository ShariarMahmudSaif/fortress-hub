import { Controller, Post, Body } from "@nestjs/common";
import { ModerationService } from "./moderation.service";

@Controller("moderation")
export class ModerationController {
  constructor(private readonly moderationService: ModerationService) {}

  @Post("classify")
  async classify(@Body() body: { content: string }) {
    return this.moderationService.classifyContent(body.content);
  }

  @Post("log")
  async log(
    @Body() body: { contentId: string; decision: string; moderatorId: string },
  ) {
    await this.moderationService.logDecision(
      body.contentId,
      body.decision,
      body.moderatorId,
    );
    return { message: "Decision logged" };
  }
}
