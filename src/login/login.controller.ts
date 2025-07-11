import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpCode, HttpStatus, Req } from '@nestjs/common';
import { LoginService } from './login.service';
import { CreateLoginDto } from './dto/create-login.dto';
import { UpdateLoginDto } from './dto/update-login.dto';
import { Response } from 'express';

@Controller('login')
export class LoginController {
  constructor(private readonly loginService: LoginService) {}

  @Post()
  async create(@Body() createLoginDto: CreateLoginDto, @Res() res: Response) {
    let rememberme: boolean = false;
    const res0: {success: boolean, message: string} | undefined = await this.loginService.create(createLoginDto);
    if(res0 === undefined || res0.success === false){
      if(res0?.message === "User not found!"){
        return res.status(HttpStatus.BAD_REQUEST).json({status: "not ok", message: "User not found!"})
      }
    }
    return res.status(HttpStatus.OK).json({res0});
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
