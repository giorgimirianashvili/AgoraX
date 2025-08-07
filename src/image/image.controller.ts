import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Param,
  Post,
  Req,
  Res,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { ImageService } from './image.service';
import { Request, Response } from 'express';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';

@Controller('image')
export class ImageController {
  constructor(private readonly imageService: ImageService) {}
  @Get(':id')
  async fetchImage(@Param('id') id: string, @Res() response: Response) {
    const res0: { imagedata: Buffer; extension: string } | undefined =
      await this.imageService.returnImage(id);
    console.log(res0);

    return response
      .status(HttpStatus.OK)
      .setHeader('Content-Type', `image/${res0.extension}`)
      .send(res0.imagedata);
  }

  // @Post('multiple')
  // async fetchImages(@Body() body: {images: string[]}, @Res() response: Response){
  //   const res0 = await this.imageService.returnImages(body.images);
  //   return response.status(HttpStatus.OK).json(res0);
  // }

  @Post('profilepic')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './images/profilepic',
        filename: (req, file, cb) => {
          file.originalname, cb(null, file.originalname);
        },
      }),
    }),
  )
  saveImg0(
    @UploadedFile() file: Express.Multer.File,
    @Body() body: { owner: string },
  ) {
    // The file's name get's it's value from the callback from  line 42
    // console.log("body", body.owner);
    const res0 = this.imageService.saveimg(file, body);
    return { success: true, status: 'ok' };
  }

  // @Post('postpic')
  // @UseInterceptors(
  //   FileInterceptor('file', {
  //     storage: diskStorage({
  //       destination: './images/postpic',
  //       filename: (req, file, cb) => {
  //         file.originalname, cb(null, file.originalname);
  //       },
  //     }),
  //   }),
  // )
  // saveImg1(
  //   @UploadedFile() file: Express.Multer.File,
  //   @Body() body: { owner: string },
  // ) {
  //   // The file's name get's it's value from the callback from  line 42
  //   // console.log("body", body.owner);
  //   const res0 = this.imageService.saveimg(file, body);
  //   return { success: true, status: 'ok' };
  // }
}
