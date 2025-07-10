import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { PrismaService } from 'services/prisma.service';
import { Encrypt0r } from 'services/universalEncryptor/universalEncryptor.service';
import { BufferMod } from 'services/buffercombinator.service';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Module({
  imports: [
    ClientsModule.register([
      {
        transport: Transport.REDIS,
        name: 'KEY_REG',
        options: { host: '192.168.0.106', port: 6378 },
      },
    ]),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      signOptions: { expiresIn: '1d', algorithm: 'RS256' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, PrismaService, Encrypt0r, BufferMod, ConfigService],
})
export class AuthModule {}
