import { Test, TestingModule } from '@nestjs/testing';
import { EmailVerController } from './email-ver.controller';
import { EmailVerService } from './email-ver.service';

describe('EmailVerController', () => {
  let controller: EmailVerController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EmailVerController],
      providers: [EmailVerService],
    }).compile();

    controller = module.get<EmailVerController>(EmailVerController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
