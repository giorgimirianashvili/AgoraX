import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { VerService } from './ver.service';
import { VerController } from './ver.controller';

@Module({
  controllers: [VerController],
  providers: [VerService],
})
export class VerModule {}
