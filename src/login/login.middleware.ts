import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response } from 'express';

@Injectable()
export class LoginMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: () => void) {
    // console.log(req.body);
    const rememberme: boolean | undefined = req.body['rememberme'];
    if (rememberme === undefined) {
      // console.log("it is undefined");
      req.body['rememberme'] = true;
      // console.log(req.body);
      // console.log(req.body["rememberme"]);
    }
    // console.log(req.body["rememberme"]);
    next();
  }
}
