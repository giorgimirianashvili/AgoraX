import { Test, TestingModule } from '@nestjs/testing';
import { EmailVerService } from './email-ver.service';

describe('EmailVerService', () => {
  let service: EmailVerService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EmailVerService],
    }).compile();

    service = module.get<EmailVerService>(EmailVerService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
