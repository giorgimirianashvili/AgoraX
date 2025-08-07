import { Module } from '@nestjs/common';
import { ImageService } from './image.service';
import { ImageController } from './image.controller';
import { PrismaService } from 'services/prisma.service';
import { BufferMod } from 'services/buffercombinator.service';
import { Encrypt0r } from 'services/universalEncryptor/universalEncryptor.service';
import { ImageConvertionService } from 'services/imageconvert.service';

@Module({
  controllers: [ImageController],
  providers: [
    ImageService,
    PrismaService,
    BufferMod,
    Encrypt0r,
    ImageConvertionService,
  ],
})
export class ImageModule {}
