import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './providers/users.service';

describe('UsersController', () => {
  let controller: UsersController;

  beforeEach(async () => {
    const usersServiceMock = {
      findAll: jest.fn(),
      findOneById: jest.fn(),
      createUser: jest.fn(),
      createMany: jest.fn(),
      deleteUserById: jest.fn(),
    } as Partial<UsersService>;

    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        {
          provide: UsersService,
          useValue: usersServiceMock,
        },
      ],
    }).compile();

    controller = module.get<UsersController>(UsersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
