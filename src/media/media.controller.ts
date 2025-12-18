import {
  Controller,
  Post,
  Get,
  Param,
  UploadedFile,
  UseInterceptors,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { MediaService } from "./media.service";

@Controller("media")
export class MediaController {
  constructor(private readonly mediaService: MediaService) {}

  @Post("upload")
  @UseInterceptors(FileInterceptor("file"))
  async uploadMedia(@UploadedFile() file: any) {
    return this.mediaService.uploadMedia(file);
  }

  @Get("stream/:id")
  async streamMedia(@Param("id") id: string) {
    return this.mediaService.streamMedia(id);
  }
}
