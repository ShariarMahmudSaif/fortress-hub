export class CreateRewardCommand {
  constructor(
    public readonly userId: number,
    public readonly type: string,
    public readonly amount: number,
  ) {}
}
