import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { EmailVerService } from './email-ver.service';
import { EmailVerGuard } from './email-ver.guard';
import { Request } from 'express';
import { Req } from '@nestjs/common';

@Controller('email-ver')
export class EmailVerController {
  constructor(private readonly emailVerService: EmailVerService) {}
  @UseGuards(EmailVerGuard)
  @Get()
  return0(@Req() reqbody: Request) {
    console.log(reqbody['token0']);
    return this.emailVerService.verifyEmail(reqbody['token0']);
  }
  @Post()
  appendRetries(@Body() reqbody: Request) {
    // this.emailVerService.
  }
}
