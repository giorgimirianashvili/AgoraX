import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { VerModule } from './ver/ver.module';
import { VerMiddleware } from './ver/ver.middleware';
import { VerController } from './ver/ver.controller';
import { EmailVerModule } from './email-ver/email-ver.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ProductsModule } from './products/products.module';
import { UserModule } from './user/user.module';
import { LoginModule } from './login/login.module';
import { LoginMiddleware } from './login/login.middleware';
import { LoginController } from './login/login.controller';
import { ImageModule } from './image/image.module';

@Module({
  imports: [
    AuthModule,
    VerModule,
    EmailVerModule,
    ConfigModule.forRoot({
      envFilePath: '/Users/giorgi/Developer/quick-cash-3/back0/.env', // Replace with your actual .env filepath
    }),
    ProductsModule,
    UserModule,
    LoginModule,
    ImageModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(VerMiddleware).forRoutes(VerController);
    consumer.apply(LoginMiddleware).forRoutes(LoginController);
  }
}
