import { Controller, Post, Body, Get, Param } from "@nestjs/common";
import { AutoFixService } from "./auto-fix.service";

@Controller("auto-fix")
export class AutoFixController {
  constructor(private readonly autoFixService: AutoFixService) {}

  @Post("resolve")
  async resolveIssue(
    @Body() body: { type: string; description: string; context?: any },
  ) {
    return this.autoFixService.resolveIssue(body);
  }

  @Post("generate-schema")
  async generateSchema(@Body() body: { entityName: string; fields: any[] }) {
    const schema = await this.autoFixService.generateSchema(
      body.entityName,
      body.fields,
    );
    return { schema };
  }

  @Get("premade-schema/:type")
  async getPremadeSchema(@Param("type") type: string) {
    const schema = await this.autoFixService.getPremadeSchema(type);
    return { schema };
  }
}
