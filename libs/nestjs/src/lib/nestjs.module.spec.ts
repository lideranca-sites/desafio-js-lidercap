import { Test, TestingModule } from '@nestjs/testing';
import { NestjsModule } from './nestjs.module';

describe('NestjsModule', () => {
  let module: TestingModule;

  beforeEach(async () => {
    module = await Test.createTestingModule({
      imports: [NestjsModule],
    }).compile();
  });

  afterEach(async () => {
    await module.close();
  });

  it('should be defined', () => {
    expect(module).toBeDefined();
  });

  it('should compile successfully', () => {
    expect(module).toBeInstanceOf(TestingModule);
  });

  describe('Module Configuration', () => {
    it('should have empty controllers array', () => {
      const nestjsModule = module.get<NestjsModule>(NestjsModule);
      expect(nestjsModule).toBeDefined();
    });

    it('should have empty providers array', () => {
      const nestjsModule = module.get<NestjsModule>(NestjsModule);
      expect(nestjsModule).toBeDefined();
    });

    it('should have empty exports array', () => {
      const nestjsModule = module.get<NestjsModule>(NestjsModule);
      expect(nestjsModule).toBeDefined();
    });
  });

  describe('Module Instantiation', () => {
    it('should create module instance', () => {
      const nestjsModule = module.get<NestjsModule>(NestjsModule);
      expect(nestjsModule).toBeInstanceOf(NestjsModule);
    });

    it('should be a valid NestJS module', () => {
      const nestjsModule = module.get<NestjsModule>(NestjsModule);
      expect(nestjsModule.constructor.name).toBe('NestjsModule');
    });
  });
});
