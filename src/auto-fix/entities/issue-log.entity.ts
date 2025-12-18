import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from "typeorm";

@Entity("issue_logs")
export class IssueLogEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  issueType: string; // e.g., 'bug', 'glitch', 'bad_code'

  @Column("text")
  description: string;

  @Column("text", { nullable: true })
  stackTrace: string;

  @Column("json", { nullable: true })
  context: any; // Additional context

  @Column()
  status: string; // 'detected', 'fixing', 'fixed', 'failed'

  @Column("json", { nullable: true })
  fixesApplied: any[]; // List of fixes tried

  @CreateDateColumn()
  createdAt: Date;

  @Column({ nullable: true })
  resolvedAt: Date;
}
