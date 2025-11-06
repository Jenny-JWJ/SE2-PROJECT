import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class InterviewDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  id: string;
}
