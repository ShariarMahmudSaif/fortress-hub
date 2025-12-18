import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AutoFixService } from "./auto-fix.service";
import { AutoFixController } from "./auto-fix.controller";
import { IssueLogEntity } from "./entities/issue-log.entity";
import { LlmModule } from "../llm/llm.module"; // For AI assistance

@Module({
  imports: [TypeOrmModule.forFeature([IssueLogEntity]), LlmModule],
  controllers: [AutoFixController],
  providers: [AutoFixService],
  exports: [AutoFixService],
})
export class AutoFixModule {}
