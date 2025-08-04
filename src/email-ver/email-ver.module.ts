import { Module } from '@nestjs/common';
import { EmailVerService } from './email-ver.service';
import { EmailVerController } from './email-ver.controller';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { Encrypt0r } from 'services/universalEncryptor/universalEncryptor.service';
import { PrismaService } from 'services/prisma.service';
// import {CacheModule} from '@nestjs/cache-manager';
// import {redisStore} from 'cache-manager-ioredis'

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: '/Users/giorgi/Developer/quick-cash-3/back0/.env',
    }),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({}),
    // CacheModule.registerAsync({
    //   useFactory: async ()=>{
    //     store: await redisStore({
    //       host: 'localhost',
    //       port: 6377,
    //       ttl: 60
    //     })
    //   }
    // })
  ],
  controllers: [EmailVerController],
  providers: [EmailVerService, Encrypt0r, PrismaService],
})
export class EmailVerModule {}
