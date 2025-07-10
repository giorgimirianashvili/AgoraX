import { Test, TestingModule } from '@nestjs/testing';
import { VerController } from './ver.controller';
import { VerService } from './ver.service';

describe('VerController', () => {
  let controller: VerController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [VerController],
      providers: [VerService],
    }).compile();

    controller = module.get<VerController>(VerController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
