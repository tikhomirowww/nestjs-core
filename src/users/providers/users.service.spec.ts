import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { CreateGoogleUserProvider } from './create-google-user.provider';
import { FindOneByGoogleIdProvider } from './find-one-by-google-id.provider';
import { CreateUserProvider } from './create-user.provider';
import { DataSource } from 'typeorm';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from '../user.entity';
import { UsersCreateMany } from './users-create-many.provider';
import { CreateUserDto } from '../dtos/create-user.dto';

describe('UsersService', () => {
  let usersService: UsersService;

  beforeEach(async () => {
    const mockCreateUserProvider: Partial<CreateUserProvider> = {
      createUser: (createUserDto: CreateUserDto) =>
        Promise.resolve({
          id: 'someId',
          firstName: createUserDto.firstName,
          lastName: createUserDto.lastName,
          email: createUserDto.email,
          password: 'hashedPassword',
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date(),
          posts: [],
        }),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: CreateUserProvider, useValue: mockCreateUserProvider },
        { provide: DataSource, useValue: {} },
        { provide: getRepositoryToken(User), useValue: {} },
        { provide: CreateGoogleUserProvider, useValue: {} },
        { provide: FindOneByGoogleIdProvider, useValue: {} },
        { provide: UsersCreateMany, useValue: {} },
      ],
    }).compile();

    usersService = module.get<UsersService>(UsersService);
  });

  it('Service should be defined', () => {
    expect(usersService).toBeDefined();
  });

  describe('createUser', () => {
    it('should be defined', () => {
      expect(usersService.createUser).toBeDefined();
    });

    it('should create a new user', async () => {
      const createUserDto: CreateUserDto = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        password: 'securePassword123',
      };

      const result = await usersService.createUser(createUserDto);
      expect(result).toEqual({
        id: 'someId',
        firstName: createUserDto.firstName,
        lastName: createUserDto.lastName,
        email: createUserDto.email,
        password: 'hashedPassword',
        isActive: true,
        createdAt: expect.any(Date),
        updatedAt: expect.any(Date),
        posts: [],
      });
    });
  });
});
