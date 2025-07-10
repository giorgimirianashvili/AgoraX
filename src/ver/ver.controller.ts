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
} from '@nestjs/common';
import { VerService } from './ver.service';
import { CreateVerDto } from './dto/create-ver.dto';
import { UpdateVerDto } from './dto/update-ver.dto';
import { Request } from 'express';
import { FastifyRequest } from 'fastify';

@Controller('ver')
export class VerController {
  constructor(private readonly verService: VerService) {}

  @Post()
  create(@Body() createVerDto: CreateVerDto, @Req() requst: FastifyRequest) {
    return this.verService.create(createVerDto, requst['usertoken']);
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
