import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response } from 'express';

@Injectable()
export class VerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: () => void) {
    console.log(req.cookies['user-auth']);
    req['usertoken'] = req.cookies['user-auth'];
    next();
  }
}
