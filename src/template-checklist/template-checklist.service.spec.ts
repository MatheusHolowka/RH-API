import { Test, TestingModule } from '@nestjs/testing';
import { TemplateChecklistService } from './template-checklist.service';

describe('TemplateChecklistService', () => {
  let service: TemplateChecklistService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TemplateChecklistService],
    }).compile();

    service = module.get<TemplateChecklistService>(TemplateChecklistService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
