import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as cors from 'cors';
// import { MicroserviceOptions, Transport } from '@nestjs/microservices';
// Balls
import { ValidationPipe } from '@nestjs/common';
// import {
//   FastifyAdapter,
//   NestFastifyApplication,
// } from '@nestjs/platform-fastify';
import * as cookieParser from 'cookie-parser';
import { NestExpressApplication } from '@nestjs/platform-express';
import * as path from 'path';
// const cookie = require('@fastify/cookie');

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  // app.connectMicroservice<MicroserviceOptions>({
  //   transport: Transport.REDIS,
  //   options: {
  //     host: '192.168.0.100',
  //     port: 6378
  //   }
  // });]
  // await app.register(require('@fastify/cookie'))
  // await app.register(cookie);

  app.useGlobalPipes(new ValidationPipe({ transform: true }));
  console.log(path.join(__dirname, '../..', 'images'));
  app.useStaticAssets(path.join(__dirname, '../..', 'images'), {
    prefix: '/img/',
  });
  app.use(cookieParser());
  app.enableCors({
    origin: ['http://localhost:3001', 'http://localhost:3000'],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true,
  });
  // Example middleware boilerplate
  // await app.startAllMicroservices();
  await app.listen(process.env.PORT ?? 3000);
}

bootstrap();

// This code was fully written by Giorgi Mirianashvili