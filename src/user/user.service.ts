import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'services/prisma.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UserService {
  constructor(
    private prismaservice: PrismaService,
    private jwts: JwtService,
  ) {}
  async create(
    createUserDto: CreateUserDto,
    cookie: string,
  ): Promise<string | undefined> {
    console.log(cookie);
    const decrypted = this.jwts.decode(cookie);
    console.log(decrypted.payload);
    const user = await this.prismaservice.user.findMany({
      where: { email: decrypted.payload },
    });
    if (user.length === 0) {
      return undefined;
    }
    return user[0].identifier;
  }

  findAll() {
    return `This action returns all user`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
