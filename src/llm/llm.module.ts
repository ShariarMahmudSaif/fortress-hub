import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { LlmService } from "./llm.service";
import { LlmController } from "./llm.controller";
import { LlmEntity } from "./entities/llm.entity";

@Module({
  imports: [TypeOrmModule.forFeature([LlmEntity])],
  controllers: [LlmController],
  providers: [LlmService],
  exports: [LlmService],
})
export class LlmModule {}
