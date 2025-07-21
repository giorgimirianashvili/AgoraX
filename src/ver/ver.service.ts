import { Injectable } from '@nestjs/common';
import { CreateVerDto } from './dto/create-ver.dto';
import { UpdateVerDto } from './dto/update-ver.dto';

@Injectable()
export class VerService {
  create(createVerDto: CreateVerDto, cookie: string) {
    if (!cookie) {
      return { success: false };
    }
    return { success: true };
  }

  findAll() {
    return `This action returns all ver`;
  }

  findOne(id: number) {
    return `This action returns a #${id} ver`;
  }

  update(id: number, updateVerDto: UpdateVerDto) {
    return `This action updates a #${id} ver`;
  }

  remove(id: number) {
    return `This action removes a #${id} ver`;
  }
}
