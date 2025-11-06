import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class InternshipDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  id: string;
}
