import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from "typeorm";

@Entity("moderation_logs")
export class ModerationEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  contentId: string;

  @Column()
  decision: string; // e.g., 'approved', 'rejected'

  @Column()
  moderatorId: string;

  @CreateDateColumn()
  timestamp: Date;

  @Column({ nullable: true })
  hash: string; // For blockchain audit
}
