import { Injectable, InternalServerErrorException } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { BufferMod } from 'services/buffercombinator.service';
import { ImageConvertionService } from 'services/imageconvert.service';
import { PrismaService } from 'services/prisma.service';
import { Encrypt0r } from 'services/universalEncryptor/universalEncryptor.service';

@Injectable()
export class ImageService {
  constructor(
    private prismaservice: PrismaService,
    private bm: BufferMod,
    private enc: Encrypt0r,
    private file0: ImageConvertionService,
  ) {}
  async returnImage(id: string) {
    const data0 = fs.readdirSync('images');
    console.log(data0);
    const extensionless: string[] = [];
    for (let i = 0; i < data0.length; i++) {
      // const extension = path.extname(data0[i]);
      let extensionless0: string[] = data0[i].split('.');
      // for(let i=0; i<extensionless0.length; i++){
      //   const filtered0 = extensionless0.split('.');
      //   console.log(filtered0);
      // }
      extensionless.push(extensionless0[0]);
    }
    const realimage: number = extensionless.indexOf(id);
    const path0: string = data0[realimage];
    return {
      imagedata: fs.readFileSync(path.join('images', path0)),
      extension: path.extname(data0[realimage]).split('.')[1],
    };
  }

  // async returnImages(images0: string[]){
  //   const images: string[] = [];
  //   for(let i=0; i<images0.length; i++){
  //     const image = fs.readFileSync(path.join(__dirname, '../../..', images0[i]));
  //     images.push(image.toString('base64'));
  //   }
  //   console.log(images);
  //   return images;
  // }

  async saveimg(file: Express.Multer.File, body: { owner: string }) {
    const extension: string = path.extname(file.originalname);
    const name0 = await this.enc.createSha256(file.originalname);
    if (name0 instanceof InternalServerErrorException) {
      return name0;
    }
    const name1: string = body.owner + extension;
    console.log(body.owner);
    await this.prismaservice.user.updateMany({
      where: { identifier: body.owner },
      data: {
        profile_pic: name1,
      },
    });
    console.log(name1);
    console.log(path.join('./images/profilepic', file.originalname));
    console.log(path.join('./images/profilepic', name1));
    fs.renameSync(
      path.join('./images/profilepic', file.originalname),
      path.join('./images/profilepic', name1),
    );
    this.file0.converToJPG(path.join('./images/profilepic', name1));
    return { status: 'ok' };
  }
}

