import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service.js';
import { DataSource } from 'typeorm';
import { PasswordUtility } from '../common/utility/password.utility.js';
import { JwtUtility } from '../common/utility/jwt.utility.js';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: DataSource, useValue: {} },
        { provide: PasswordUtility, useValue: {} },
        { provide: JwtUtility, useValue: {} },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
