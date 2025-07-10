import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { Encrypt0r } from 'services/universalEncryptor/universalEncryptor.service';
import { PrismaService } from 'services/prisma.service';
import { BufferMod } from 'services/buffercombinator.service';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService, Encrypt0r, PrismaService, BufferMod],
})
export class ProductsModule {}
