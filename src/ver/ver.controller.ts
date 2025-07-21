import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Req,
  UseGuards,
  Res,
  HttpStatus,
} from '@nestjs/common';
import { VerService } from './ver.service';
import { CreateVerDto } from './dto/create-ver.dto';
import { UpdateVerDto } from './dto/update-ver.dto';
import { Request, Response } from 'express';

@Controller('ver')
export class VerController {
  constructor(private readonly verService: VerService) {}

  @Post()
  async create(
    @Body() createVerDto: CreateVerDto,
    @Req() request: Request,
    @Res() response: Response,
  ) {
    const token = request.headers['access-token'];
    console.log('token', token);
    if (token === undefined) {
      return response.status(HttpStatus.OK).json({ success: false });
    }

    const res0: { success: boolean } | undefined = await this.verService.create(
      createVerDto,
      token[0],
    );
    if (res0 === undefined) {
      return response
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ success: false });
    }
    return response.status(HttpStatus.OK).json({ success: res0.success });
  }

  @Get()
  findAll() {
    return this.verService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.verService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateVerDto: UpdateVerDto) {
    return this.verService.update(+id, updateVerDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.verService.remove(+id);
  }
}
