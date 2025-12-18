/* eslint-disable @typescript-eslint/no-unused-vars */ import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { MediaEntity } from "./entities/media.entity";

@Injectable()
export class MediaService {
  constructor(
    @InjectRepository(MediaEntity)
    private mediaRepository: Repository<MediaEntity>,
  ) {}

  // Placeholder for media streaming logic
  async streamMedia(mediaId: string): Promise<any> {
    // Implement WebRTC or gRPC streaming
    return { message: "Media streaming not implemented yet" };
  }

  async uploadMedia(file: any): Promise<MediaEntity> {
    // Implement upload to IPFS or local storage
    const media = this.mediaRepository.create({ filename: file.filename });
    return this.mediaRepository.save(media);
  }
}
