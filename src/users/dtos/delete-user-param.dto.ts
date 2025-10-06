import { ApiProperty } from '@nestjs/swagger';
import { IsUUID } from 'class-validator';

export class DeleteUserParamDto {
  @ApiProperty({
    description: 'Delete user with specific id',
    example: '1',
  })
  @IsUUID()
  id: string;
}
