import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from "typeorm";

@Entity("llm_interactions")
export class LlmEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  query: string;

  @Column("text")
  response: string;

  @Column()
  tenantId: string;

  @CreateDateColumn()
  timestamp: Date;

  @Column({ nullable: true })
  signedResponse: string; // For audit
}
