import { UserDto } from '../../users/dto/user.dto';

import { InternshipDto } from '../../internships/dto/internship.dto';

import {
  // decorators here

  IsString,
  IsOptional,
  ValidateNested,
  IsNotEmptyObject,
} from 'class-validator';

import {
  // decorators here
  ApiProperty,
} from '@nestjs/swagger';

import {
  // decorators here
  Type,
} from 'class-transformer';

export class CreateApplicationDto {
  @ApiProperty({
    required: false,
    type: () => String,
  })
  @IsOptional()
  @IsString()
  status?: string | null;

  @ApiProperty({
    required: false,
    type: () => UserDto,
  })
  @IsOptional()
  @ValidateNested()
  @Type(() => UserDto)
  @IsNotEmptyObject()
  student?: UserDto | null;

  @ApiProperty({
    required: false,
    type: () => InternshipDto,
  })
  @IsOptional()
  @ValidateNested()
  @Type(() => InternshipDto)
  @IsNotEmptyObject()
  internship?: InternshipDto | null;

  @ApiProperty({
    required: false,
    type: () => String,
  })
  @IsOptional()
  @IsString()
  motivationText?: string | null;

  // Don't forget to use the class-validator decorators in the DTO properties.
}
