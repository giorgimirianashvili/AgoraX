import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Res,
  HttpCode,
  HttpStatus,
  Req,
} from '@nestjs/common';
import { LoginService } from './login.service';
import { CreateLoginDto } from './dto/create-login.dto';
import { UpdateLoginDto } from './dto/update-login.dto';
import { Response } from 'express';

@Controller('login')
export class LoginController {
  constructor(private readonly loginService: LoginService) {}

  @Post()
  async create(@Body() createLoginDto: CreateLoginDto, @Res() res: Response) {
    console.log(createLoginDto);
    const res0:
      | {
          success: boolean;
          message: string;
          accesstoken: string;
          auth_token: string;
          csrf: string;
        }
      | undefined = await this.loginService.create(createLoginDto);
    console.log(res0);
    if (res0 === undefined || res0.success === false) {
      if (res0?.message === 'User not found!') {
        return res
          .status(HttpStatus.BAD_REQUEST)
          .json({ status: 'not ok', message: 'User not found!' });
      }
    }
    if (res0?.accesstoken === undefined) {
      return res.status(HttpStatus.BAD_REQUEST).json({});
    }
    return res
      .status(HttpStatus.OK)
      .setHeader('access-token', res0.accesstoken)
      .setHeader('access-control-expose-headers', 'access-token')
      .json({ success: res0.success });
  }

  @Get()
  findAll() {
    return this.loginService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.loginService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateLoginDto: UpdateLoginDto) {
    return this.loginService.update(+id, updateLoginDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.loginService.remove(+id);
  }
}
