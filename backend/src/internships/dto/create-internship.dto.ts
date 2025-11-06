import { UserDto } from '../../users/dto/user.dto';

import {
  // decorators here

  IsString,
  IsOptional,
  ValidateNested,
} from 'class-validator';

import {
  // decorators here
  ApiProperty,
} from '@nestjs/swagger';

import {
  // decorators here
  Type,
} from 'class-transformer';

export class CreateInternshipDto {
  @ApiProperty({
    required: false,
    type: () => UserDto,
  })
  @ValidateNested()
  @Type(() => UserDto)
  company: UserDto;

  @ApiProperty({
    required: false,
    type: () => String,
  })
  @IsOptional()
  @IsString()
  optionalSkills?: string | null;

  @ApiProperty({
    required: true,
    type: () => String,
  })
  @IsString()
  requiredSkills: string;

  @ApiProperty({
    required: true,
    type: () => String,
  })
  @IsString()
  endDate: string;

  @ApiProperty({
    required: true,
    type: () => String,
  })
  @IsString()
  startDate: string;

  @ApiProperty({
    required: true,
    type: () => String,
  })
  @IsString()
  duration: string;

  @ApiProperty({
    required: true,
    type: () => String,
  })
  @IsString()
  salary: string;

  @ApiProperty({
    required: true,
    type: () => String,
  })
  @IsString()
  type: string;

  @ApiProperty({
    required: true,
    type: () => String,
  })
  @IsString()
  description: string;

  @ApiProperty({
    required: true,
    type: () => String,
  })
  @IsString()
  title: string;
}
