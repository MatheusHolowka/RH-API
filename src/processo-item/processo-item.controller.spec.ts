import { Test, TestingModule } from '@nestjs/testing';
import { ProcessoItemController } from './processo-item.controller';
import { ProcessoItemService } from './processo-item.service';

describe('ProcessoItemController', () => {
  let controller: ProcessoItemController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProcessoItemController],
      providers: [ProcessoItemService],
    }).compile();

    controller = module.get<ProcessoItemController>(ProcessoItemController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
