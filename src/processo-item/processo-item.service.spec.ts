import { Test, TestingModule } from '@nestjs/testing';
import { ProcessoItemService } from './processo-item.service';

describe('ProcessoItemService', () => {
  let service: ProcessoItemService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProcessoItemService],
    }).compile();

    service = module.get<ProcessoItemService>(ProcessoItemService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
