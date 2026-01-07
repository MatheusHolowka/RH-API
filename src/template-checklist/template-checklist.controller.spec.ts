import { Test, TestingModule } from '@nestjs/testing';
import { TemplateChecklistController } from './template-checklist.controller';
import { TemplateChecklistService } from './template-checklist.service';

describe('TemplateChecklistController', () => {
  let controller: TemplateChecklistController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TemplateChecklistController],
      providers: [TemplateChecklistService],
    }).compile();

    controller = module.get<TemplateChecklistController>(TemplateChecklistController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
