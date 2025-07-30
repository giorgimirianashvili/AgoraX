import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Resend } from 'resend';
import { PrismaService } from 'services/prisma.service';
import { Encrypt0r } from 'services/universalEncryptor/universalEncryptor.service';

@Injectable()
export class EmailVerService {
  private resendapi: Resend;
  constructor(
    private cs: ConfigService,
    private jwts: JwtService,
    private enc: Encrypt0r,
    private ps: PrismaService
  ) {
    this.resendapi = new Resend(this.cs.get<string>('RESENDAPIKEY'));
  }

  async verifyEmail(token0: string) {
    const email0: { payload: string; iat: number; exp: number } =
      await this.jwts.decode(token0);
    console.log(email0);

    try {
      const res0 = await this.resendapi.emails.send({
        from: 'SportsX <onboarding@resend.dev>',
        to: email0.payload,
        subject: 'ვერიფიკაცია',
        html: `<div><h1 style="width: fit-content; padding: 5px; color: rgb(45, 92, 242); border-bottom: 1px solid grey">ვერიფიკაციის კოდი<h1/><p style="font-size: 15px; justify-content: center; align-items: center; display: flex">${this.enc.randonStr(16)}</p><div/>`,
      });
      return res0;
    } catch (error) {
      return error.message;
    }
  }


  async appendRetries(data: string){
  }
}
