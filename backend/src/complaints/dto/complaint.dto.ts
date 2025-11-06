import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class ComplaintDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  id: string;
}
