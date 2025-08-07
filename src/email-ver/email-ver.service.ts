import { CACHE_MANAGER } from '@nestjs/cache-manager';
import {
  Inject,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Resend } from 'resend';
import { PrismaService } from 'services/prisma.service';
import { Encrypt0r } from 'services/universalEncryptor/universalEncryptor.service';
import { Cache } from 'cache-manager';

@Injectable()
export class EmailVerService {
  private resendapi: Resend;
  constructor(
    private cs: ConfigService,
    private jwts: JwtService,
    private enc: Encrypt0r,
    private ps: PrismaService,
    // @Inject(CACHE_MANAGER) private cm: Cache
  ) {
    this.resendapi = new Resend(this.cs.get<string>('RESENDAPIKEY'));
  }

  async verifyEmail(token0: string) {
    const email0: { payload: string; iat: number; exp: number } =
      await this.jwts.decode(token0);
    console.log(email0);
    try {
      const random0: string = this.enc.randonStr(16);
      const encrypted0 = await this.enc.encrypt(
        email0.payload,
        '/Users/giorgi/Developer/quick-cash-3/back0/public.pem',
      );
      if (encrypted0 instanceof InternalServerErrorException) {
        return 'error';
      }
      if (process.env.PUBPATH === undefined) {
        return 'error';
      }
      const encrypted1 = await this.enc.encrypt(random0, process.env.PUBPATH);
      if (encrypted1 instanceof InternalServerErrorException) {
        return 'error';
      }
      // this.cm.set(encrypted0, encrypted1);
      const res0 = await this.resendapi.emails.send({
        from: 'AgoraX <onboarding@resend.dev>',
        to: email0.payload,
        subject: 'ვერიფიკაცია',
        html: `<div><h1 style="width: fit-content; padding: 5px; color: rgb(45, 92, 242); border-bottom: 1px solid grey">ვერიფიკაციის კოდი<h1/><p style="font-size: 15px; justify-content: center; align-items: center; display: flex">${random0}</p><div/>`,
      });
      return res0;
    } catch (error) {
      return error.message;
    }
  }

  async verifyEmail1(data: string) {}
}
