import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { JwtService, JwtVerifyOptions } from '@nestjs/jwt';
import { Request } from 'express';
import { Observable } from 'rxjs';
import * as fs from 'fs';

@Injectable()
export class EmailVerGuard implements CanActivate {
  constructor(private jwts: JwtService) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const req0 = context.switchToHttp().getRequest<Request>();
    const cookies0 = req0.cookies['auth0'];
    if (!cookies0) {
      return false;
    }
    const readfile0 = fs.readFileSync(
      '/Users/giorgi/Developer/quick-cash-3/back0/private.pem',
      'utf-8',
    );
    try {
      this.jwts.verify(cookies0, { publicKey: readfile0 });
      req0['token0'] = cookies0;
      return true;
    } catch (_error) {
      return false;
    }
  }
}
