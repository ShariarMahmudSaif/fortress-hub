import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from "typeorm";

@Entity("media")
export class MediaEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  filename: string;

  @Column({ nullable: true })
  url: string;

  @Column({ nullable: true })
  ipfsHash: string;

  @CreateDateColumn()
  createdAt: Date;
}
