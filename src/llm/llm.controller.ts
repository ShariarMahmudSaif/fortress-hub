import { Controller, Post, Body, UseGuards } from "@nestjs/common";
import { LlmService } from "./llm.service";
import { JwtAuthGuard } from "../identity/jwt-auth.guard"; // Assuming this exists

@Controller("llm")
@UseGuards(JwtAuthGuard)
export class LlmController {
  constructor(private readonly llmService: LlmService) {}

  @Post("ask")
  async ask(@Body() body: { query: string; tenantId: string; role: string }) {
    return {
      response: await this.llmService.askQuestion(
        body.query,
        body.tenantId,
        body.role,
      ),
    };
  }

  @Post("generate-api")
  async generateApi(@Body() body: { entitySchema: any; roleCaps: string }) {
    return {
      code: await this.llmService.generateApi(body.entitySchema, body.roleCaps),
    };
  }

  @Post("moderation-assist")
  async moderationAssist(
    @Body() body: { content: string; policyVersion: string; tenantId: string },
  ) {
    return await this.llmService.moderationAssist(
      body.content,
      body.policyVersion,
      body.tenantId,
    );
  }
}
