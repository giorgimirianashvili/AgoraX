import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Observable } from 'rxjs';
import * as fs from 'fs';

@Injectable()
export class ProductsGuard implements CanActivate {
  constructor(private jwts: JwtService) {}
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest();
    const cookies = request.cookies['test'];
    if (!cookies) {
      return false;
    }
    try {
      this.jwts.verify(cookies, {
        publicKey: fs.readFileSync(
          '/Users/giorgi/Developer/quick-cash-3/back0/public.pem',
          'utf-8',
        ),
      });
      return true;
    } catch (error) {
      return false;
    }
  }
}
