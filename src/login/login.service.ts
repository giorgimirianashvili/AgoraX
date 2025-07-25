import {
  Inject,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { CreateLoginDto } from './dto/create-login.dto';
import { UpdateLoginDto } from './dto/update-login.dto';
import { PrismaService } from 'services/prisma.service';
import { Encrypt0r } from 'services/universalEncryptor/universalEncryptor.service';
import { JwtService } from '@nestjs/jwt';
import { BufferMod } from 'services/buffercombinator.service';
import * as fs from 'fs';
import { ClientProxy } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';
import { catchError, firstValueFrom, of, timeout } from 'rxjs';

@Injectable()
export class LoginService {
  constructor(
    private ps: PrismaService, // Add these in module's providers
    private enc: Encrypt0r,
    private jwts: JwtService,
    private bm: BufferMod,
    private cs: ConfigService,
    @Inject('KEY_REG') private kr: ClientProxy,
  ) {}
  async create(
    createLoginDto: CreateLoginDto,
  ): Promise<
    | {
        success: boolean;
        message: string;
        accesstoken: string;
        auth_token: string;
        csrf: string;
      }
    | undefined
  > {
    // return 'This action adds a new login';
    const res0 = await this.ps.user.findMany({
      where: { email: createLoginDto.email },
    });
    console.log(res0);
    if (res0.length === 0) {
      return {
        success: false,
        message: 'User not found!',
        accesstoken: '',
        auth_token: '',
        csrf: '',
      };
    }
    const hashed0 = await this.enc.compareForSalt(
      createLoginDto.password,
      res0[0].password,
    );
    if (hashed0 === true) {
      const data0 = await this.enc.createSha256(
        this.bm.NormalCombination(res0[0].name, res0[0].surname, res0[0].email),
      );
      if (data0 instanceof InternalServerErrorException) {
        return {
          success: false,
          message: 'Internal server error!',
          accesstoken: '',
          auth_token: '',
          csrf: '',
        };
      }
      const res2 = this.enc.signWithPrivate(
        res0[0].id,
        fs.readFileSync(
          '/Users/giorgi/Developer/quick-cash-3/back0/private.pem',
          'utf-8',
        ),
        'hex',
      );
      if (createLoginDto.rememberme === false) {
        return {
          success: true,
          message: 'not remembered ok',
          accesstoken: '',
          auth_token: '',
          csrf: res2,
        };
      }
      const res1 = this.jwts.sign(
        { payload: createLoginDto.email },
        {
          privateKey: fs.readFileSync(
            '/Users/giorgi/Developer/quick-cash-3/back0/private.pem',
            'utf-8',
          ),
        },
      );
      const res5 = this.cs.get<string>('RAW_DATA');
      if (res5 === undefined) {
        return {
          success: false,
          message: '',
          accesstoken: '',
          auth_token: '',
          csrf: '',
        };
      }
      const res4 = this.enc.signWithPrivate(
        res5,
        fs.readFileSync(
          '/Users/giorgi/Developer/quick-cash-3/back0/private.pem',
          'utf-8',
        ),
        'hex',
      );

      const res3 = await this.kr.send(
        { cmd: 'brochacho_just_gen_them_keys_n_smyw' },
        { data: { token: res4, email: res0[0].email } },
      );

      const res7 = await firstValueFrom(
        res3.pipe(
          timeout(10000),
          catchError(() => of(undefined)),
        ),
      );

      if(!res7){
        return {success: false, message: "", accesstoken: "", auth_token: "", csrf: ""};
      }
      return {
        success: true,
        message: 'User logged in!',
        accesstoken: res1,
        auth_token: res7,
        csrf: res2,
      };
    }
    return {
      success: false,
      message: 'nigga',
      accesstoken: '',
      auth_token: '',
      csrf: '',
    };
  }

  findAll() {
    return `This action returns all login`;
  }

  findOne(id: number) {
    return `This action returns a #${id} login`;
  }

  update(id: number, updateLoginDto: UpdateLoginDto) {
    return `This action updates a #${id} login`;
  }

  remove(id: number) {
    return `This action removes a #${id} login`;
  }
}
