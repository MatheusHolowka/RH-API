import { Test, TestingModule } from '@nestjs/testing';
import { TemplateItemController } from './template-item.controller';
import { TemplateItemService } from './template-item.service';

describe('TemplateItemController', () => {
  let controller: TemplateItemController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TemplateItemController],
      providers: [TemplateItemService],
    }).compile();

    controller = module.get<TemplateItemController>(TemplateItemController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
