import { Module } from '@nestjs/common';
import { LoginService } from './login.service';
import { LoginController } from './login.controller';
import { PrismaService } from 'services/prisma.service';
import { BufferMod } from 'services/buffercombinator.service';
import { Encrypt0r } from 'services/universalEncryptor/universalEncryptor.service';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({ signOptions: { algorithm: 'RS256' } }),
    ClientsModule.register([
      {
        transport: Transport.REDIS,
        name: 'KEY_REG',
        options: {
          host: 'localhost',
          port: 6378,
        },
      },
    ]),
  ],
  controllers: [LoginController],
  providers: [LoginService, PrismaService, BufferMod, Encrypt0r, ConfigService],
})
export class LoginModule {}
