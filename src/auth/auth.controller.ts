import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  UploadedFile,
  InternalServerErrorException,
  Res,
  HttpStatus,
  HttpException,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { Encrypt0r } from 'services/universalEncryptor/universalEncryptor.service';
import * as fs from 'fs';
import * as path from 'path';
import { Response } from 'express';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private enc: Encrypt0r,
  ) {}

  @Post()
  // @UseInterceptors(AuthInterceptor)
  // Here I needed to set headers manually
  async create(@Body() createAuthDto: CreateAuthDto, @Res() res: Response) {
    const res0: string | any | undefined =
      await this.authService.create(createAuthDto);
    if (res0 === undefined) {
      return { success: false };
    }
    if (res0 === 'User already exists!') {
      res.json({ success: false, message: 'User already exists' });
    }
    // const headers = new Headers({ 'CSRF-TOKEN': res0.forHeaders.csrf });
    return res
      .status(HttpStatus.OK)
      .setHeader('CSRF-TOKEN', res0.forHeaders.csrf)
      .setHeader('ACCESS-TOKEN', res0.forHeaders.accesstoken)
      .setHeader('REFRESH-TOKEN', res0.forHeaders.auth_token)
      .setHeader('Access-Control-Expose-Headers', 'ACCESS-TOKEN')
      .json({ success: res0.forBody.success, owner: res0.forBody.owner });
  }

  @Get()
  findAll() {
    return this.authService.findAll();
  }

  // @Post('img')
  // @UseInterceptors(
  //   FileInterceptor('file', {
  //     storage: diskStorage({
  //       destination: './images',
  //       filename: (req, file, cb) => {
  //         file.originalname, cb(null, file.originalname);
  //       },
  //     }),
  //   }),
  // )
  // saveImg(
  //   @UploadedFile() file: Express.Multer.File,
  //   @Body() body: { owner: string },
  // ) {
  //   // The file's name get's it's value from the callback from  line 42
  //   // console.log("body", body.owner);
  //   const res0 = this.authService.saveimg(file, body);
  //   return { success: true, status: 'ok' };
  // }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.authService.findOne(id);
  }

  // @Get('image/:id')
  // async fetchImage(@Param('id') id: string, @Res() response: Response){
  //   const res0: {imagedata: Buffer, extension: string} | undefined = await this.authService.returnImage(id);
  //   console.log(res0);

  //   return response.status(HttpStatus.OK).setHeader("Content-Type", `image/${res0.extension}`).send(res0.imagedata);
  // }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAuthDto: UpdateAuthDto) {
    return this.authService.update(+id, updateAuthDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.authService.remove(+id);
  }
}
