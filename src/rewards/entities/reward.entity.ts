import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from "typeorm";
import { User } from "../../identity/entities/user.entity";

@Entity()
export class Reward {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User)
  user: User;

  @Column()
  type: string; // e.g., 'points', 'badge'

  @Column("int")
  amount: number;

  @Column({ default: () => "CURRENT_TIMESTAMP" })
  earnedAt: Date;
}
