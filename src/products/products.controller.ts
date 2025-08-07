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
  ParseFilePipe,
  MaxFileSizeValidator,
  UploadedFiles,
  HttpStatus,
  Res,
  UseGuards,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import {
  FileFieldsInterceptor,
  FileInterceptor,
  FilesInterceptor,
} from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import * as fs from 'fs';
import { Response } from 'express';
import { TPDTO } from './dto/transform-product.dto';
import { ProductsGuard } from './products.guard';
import { Encrypt0r } from 'services/universalEncryptor/universalEncryptor.service';

@Controller('products')
export class ProductsController {
  constructor(
    private readonly productsService: ProductsService,
    enc: Encrypt0r,
  ) {}

  @Post()
  // @UseGuards(ProductsGuard)
  create(@Body() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  @Get()
  // @UseGuards(ProductsGuard)
  // async findAll(@Res() res: Response) {
  //   // return
  //   const res0 = await this.productsService.findAll();
  //   if (typeof res0 === 'object') {
  //     return res
  //       .status(200)
  //       .cookie('token', res0.token, {
  //         httpOnly: true,
  //         sameSite: 'strict',
  //         secure: false,
  //       })
  //       .json({ response: res0.products });
  //   }

  //   if (res0 === undefined || res0 === 'tf?') {
  //     return res.status(500).json({});
  //   }
  // }
  findAll() {
    // return
    return this.productsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }

  // If I expose the code I should do it in my way!
  @Post('/img')
  @UseInterceptors(
    FilesInterceptor('files', 15, {
      // We are using interceptors
      storage: diskStorage({
        destination: './images',
        filename: (req, file, cb) => {
          file.originalname;
          cb(null, file.originalname);
        },
      }),
    }),
  )
  savefile(
    @UploadedFiles(
      // new ParseFilePipe({
        // validators: [new MaxFileSizeValidator({ maxSize: Infinity })],
      // }),
    )
    files: Express.Multer.File[],
  ) {
    // console.log("works");
    return {
      message: 'ok',
      file_names: files[0].filename,
    };
  }

  @Post('/imgs')
  readFile(@Res() res: Response) {
    const files0: string[] = fs.readdirSync('./images');
    // console.log(files0);
    const fileDatas: string[] = [];
    console.log(files0.length);
    for (let i = 0; i < files0.length; i++) {
      const path = './images/' + files0[i];
      const file0 = fs.readFileSync(path, 'utf-8');
      fileDatas.push(file0);
    }
    return res
      .status(HttpStatus.OK)
      .setHeader('Content-Type', 'image/jpg')
      .send(fileDatas);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    return this.productsService.update(+id, updateProductDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productsService.remove(+id);
  }
}
