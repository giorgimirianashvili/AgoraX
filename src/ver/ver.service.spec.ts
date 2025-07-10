import { Test, TestingModule } from '@nestjs/testing';
import { VerService } from './ver.service';

describe('VerService', () => {
  let service: VerService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [VerService],
    }).compile();

    service = module.get<VerService>(VerService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
