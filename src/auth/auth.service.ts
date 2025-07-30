import {
  Inject,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { ClientProxy } from '@nestjs/microservices';
import { Encrypt0r } from 'services/universalEncryptor/universalEncryptor.service';
import { BufferMod } from 'services/buffercombinator.service';
import { PrismaService } from 'services/prisma.service';
import {
  firstValueFrom,
  timeout,
  catchError,
  throwError,
  of,
  Observable,
} from 'rxjs';
import * as fs from 'fs';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as path from 'path';
import * as dotenv from 'dotenv';

@Injectable()
export class AuthService {
  constructor(
    @Inject('KEY_REG') private kr: ClientProxy,
    private enc: Encrypt0r,
    private bm: BufferMod,
    private ps: PrismaService,
    private cs: ConfigService,
    private jwts: JwtService,
  ) {}

  async create(createAuthDto: CreateAuthDto) {
    const hash0: string | InternalServerErrorException =
      await this.enc.createSha256(
        this.bm.NormalCombination(
          createAuthDto.name,
          createAuthDto.surname,
          createAuthDto.email,
        ),
      );
    const rand0: string = this.enc.randonStr(16);
    // console.log(rand0); // DO NOT USE TS
    // Check if hasing of bufferized identifier failed
    if (hash0 instanceof InternalServerErrorException) {
      return { success: false, message: 'Hashing error!' }; // Refractor for good DX
    }
    // Find user by identifier
    const res0 = await this.ps.user.findMany({ where: { identifier: hash0 } });
    if (res0.length > 0) {
      return 'User already exists!'; // Refractor for good DX
    }
    // Find user by email
    // const res1 = await this.ps.user.findMany({
    //   where: { email: createAuthDto.email },
    // });
    // if (res1.length > 0) {
    //   return 'User already exists'; // Refractor for good DX
    // }

    const email_res = await this.ps.user.findMany({
      where: { email: createAuthDto.email },
    });
    if (email_res.length > 0) {
      return 'User already exists!';
    }

    // User creation
    const res1 = await this.ps.user.create({
      data: {
        identifier: hash0,
        name: createAuthDto.name,
        surname: createAuthDto.surname,
        email: createAuthDto.email,
        phone: createAuthDto.phone,
        description: createAuthDto.description,
        total_likes: 0,
        total_dislikes: 0,
        total_prods_uploaded: 0,
        forbidVerification: false,
        total_sells: 0,
        status: 'Inactive',
        rating: 0,
        password: await this.enc.encryptWithsalt(createAuthDto.password, 10),
        profile_pic: createAuthDto.image,
      },
    });

    // try{
    //   const res3 = await firstValueFrom(
    //     this.kr.emit({cmd: 'brochacho_just_gen_them_keys_n_smyw'}, {data: ''}).pipe(
    //       timeout(3000),
    //       catchError((err)=>{
    //         throw new err;
    //       })
    //     )
    //   )
    //   console.log(res3);
    // }catch(error){
    //   throw new error.message;
    // }

    // Token signing

    const token1 = this.cs.get<string>('RAW_DATA');
    if (token1 === undefined) {
      return this.cs.get<string>('env');
    }
    const token0 = this.enc.signWithPrivate(
      token1,
      fs.readFileSync(
        '/Users/giorgi/Developer/quick-cash-3/back0/private.pem',
        'utf-8',
      ),
      'base64',
    );
    // Sending data to microservice 'jwt-refresh-token-generator'
    // console.log(token0);
    const res3 = this.kr.send(
      { cmd: 'brochacho_just_gen_them_keys_n_smyw' },
      { data: { token: token0, email: createAuthDto.email } },
    );

    // Timeout setter for microservice
    const result = await firstValueFrom(
      res3.pipe(
        timeout(10000),
        catchError(() => of(undefined)),
      ),
    );

    if (!result) {
      return this.cs.get<string>('RAW_DATA');
    }

    const res5 = this.enc.signWithPrivate(
      res1.id,
      fs.readFileSync(
        '/Users/giorgi/Developer/quick-cash-3/back0/private.pem',
        'utf-8',
      ),
      'hex',
    );

    console.log('token', res5);

    const res4: { res: string; token: string } = await firstValueFrom(res3);
    return {
      forBody: {
        success: true,

        owner: res1.identifier, // I need this for something else
      },
      forHeaders: {
        auth_token: res4.token,
        csrf: res5,
        accesstoken: this.jwts.sign(
          { payload: createAuthDto.email },
          {
            privateKey: fs.readFileSync(
              '/Users/giorgi/Developer/quick-cash-3/back0/private.pem',
              // process.env.privpath ?? '',
              'utf-8',
            ),
          },
        ),
      },
    };

    // return `User ${res2.name, res2.surname} was successfully created now verify the `; // Refractor for good DX
  }

  async findAll() {
    return await this.ps.user.findMany();
  }


  async saveimg(file: Express.Multer.File, body: { owner: string }) {
    const extension: string = path.extname(file.originalname);
    const name0 = await this.enc.createSha256(file.originalname);
    if (name0 instanceof InternalServerErrorException) {
      return name0;
    }
    const name1: string = body.owner + extension;
    console.log(body.owner);
    await this.ps.user.updateMany({
      where: { identifier: body.owner },
      data: {
        profile_pic: name1,
      },
    });
    console.log(name1);
    console.log(path.join('./images', file.originalname));
    console.log(path.join('./images', name1));
    fs.renameSync(
      path.join('./images', file.originalname),
      path.join('./images', name1),
    );
    return { status: 'ok' };
  }
  //     interface Seller {
  //   id: string;
  //   name: {
  //     name: string;
  //     surname: string;
  //   };
  //   profilepic: string;
  //   phone: string;
  //   totalSells: number;
  //   totalUploads: number;
  //   totalLikes: number;
  //   totalDislikes: number;
  //   totalProducts: number;
  // }
  async findOne(id: string) {
    const res0 = await this.ps.user.findMany({ where: { identifier: id } });
    if (res0.length === 0) {
      return { status: 'not ok' };
    }

    let string = "hi";
    const res1 = res0[0];
    return {
      id: res1.id,
      name: { name: res1.name, surname: res1.surname },
      profilepic: res1.profile_pic,
      phone: res1.phone,
      description: res1.description,
      totalSells: res1.total_sells,
      totalUploads: res1.total_prods_uploaded,
      totalLikes: res1.total_likes,
      totalDislikes: res1.total_dislikes,
      totalProducts: res1.total_prods_uploaded,
    };
  }

  async returnImage(id: string){
    const data0 = fs.readdirSync('images');
    const extensionless: string[] = [];
    for(let i=0; i<data0.length; i++){
      // const extension = path.extname(data0[i]);
      let extensionless0: string[] = data0[i].split('.');
      // for(let i=0; i<extensionless0.length; i++){
      //   const filtered0 = extensionless0.split('.');
      //   console.log(filtered0);
      // }
      extensionless.push(extensionless0[0]);
    }
    const realimage: number = extensionless.indexOf(id);
    return {imagedata: fs.readFileSync(path.join('images', data0[realimage])), extension: path.extname(data0[realimage]).split('.')[1]};
  }

  update(id: number, updateAuthDto: UpdateAuthDto) {
    return `This action updates a #${id} auth`;
  }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }
}
