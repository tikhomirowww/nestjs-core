import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Headers,
  Ip,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseInterceptors,
} from '@nestjs/common';
import { CreateUserDto } from './dtos/create-user.dto';
import { PatchUserDto } from './dtos/patch-user.dto';
import { UsersService } from './providers/users.service';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiQuery,
  ApiResponse,
} from '@nestjs/swagger';
import { DeleteUserParamDto } from './dtos/delete-user-param.dto';
import { CreateManyUsersDto } from './dtos/create-many-users.dto';
import { Auth } from 'src/auth/decorators/auth.decorator';
import { AuthType } from 'src/auth/enums/enum-type';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
  @Get()
  @UseInterceptors(ClassSerializerInterceptor)
  @ApiOperation({
    summary: 'Fetches a list of users on the application',
  })
  @ApiResponse({
    status: 200,
    description: 'Users fetched successfully based on the query',
    example: [
      {
        firstName: 'John',
        email: 'john@doe.com',
      },
    ],
  })
  @ApiQuery({
    name: 'limit',
    type: 'number',
    required: false,
    description: 'The number of entities returned per query',
    example: '10',
  })
  @ApiQuery({
    name: 'page',
    type: 'number',
    required: false,
    description: 'The page number',
    example: '1',
  })
  public getUsers(
    @Query('page', new DefaultValuePipe(8), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(13), ParseIntPipe) limit: number,
  ) {
    return this.usersService.findAll(limit, page);
  }

  @Get('{/:id}')
  @ApiOperation({
    summary: 'Fetches a user with specified id',
  })
  @ApiResponse({
    status: 200,
    description: 'User fetched successfully based on the query',
    example: {
      firstName: 'John',
      email: 'john@doe.com',
    },
  })
  public getUserById(@Param('id') userId: string) {
    return this.usersService.findOneById(userId);
  }

  @Post()
  // @SetMetadata('auth', 'None')
  @Auth(AuthType.None)
  @UseInterceptors(ClassSerializerInterceptor)
  public createUser(@Body() createUserDto: CreateUserDto) {
    return this.usersService.createUser(createUserDto);
  }

  // @UseGuards(AccessTokenGuard)
  @Post('create-many')
  @ApiBearerAuth('access-token')
  public createManyUsers(@Body() createUsersDto: CreateManyUsersDto) {
    return this.usersService.createMany(createUsersDto);
  }

  @Patch()
  public patchUser(@Body() patchUserDto: PatchUserDto) {}

  @Delete('/:id')
  public deleteUser(@Param() deleteUserDtoParam: DeleteUserParamDto) {
    return this.usersService.deleteUserById(deleteUserDtoParam.id);
  }
}
