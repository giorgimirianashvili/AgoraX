import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { Encrypt0r } from 'services/universalEncryptor/universalEncryptor.service';
import { PrismaService } from 'services/prisma.service';
import { BufferMod } from 'services/buffercombinator.service';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({}),
  ],
  controllers: [ProductsController],
  providers: [ProductsService, Encrypt0r, PrismaService, BufferMod],
})
export class ProductsModule {}
