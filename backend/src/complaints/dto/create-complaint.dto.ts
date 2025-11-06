import { ApplicationDto } from '../../applications/dto/application.dto';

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

export class CreateComplaintDto {
  @ApiProperty({
    required: false,
    type: () => String,
  })
  @IsOptional()
  @IsString()
  title?: string | null;

  @ApiProperty({
    required: false,
    type: () => ApplicationDto,
  })
  @IsOptional()
  @ValidateNested()
  @Type(() => ApplicationDto)
  @IsNotEmptyObject()
  application?: ApplicationDto | null;

  @ApiProperty({
    required: false,
    type: () => String,
  })
  @IsOptional()
  @IsString()
  description?: string | null;

  // Don't forget to use the class-validator decorators in the DTO properties.
}
