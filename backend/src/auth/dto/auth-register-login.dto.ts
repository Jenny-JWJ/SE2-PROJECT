import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  MinLength,
  IsOptional,
  IsString,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { lowerCaseTransformer } from '../../utils/transformers/lower-case.transformer';

export class AuthRegisterLoginDto {
  @ApiProperty({ example: 'test1@example.com', type: String })
  @Transform(lowerCaseTransformer)
  @IsEmail()
  email: string;

  @ApiProperty()
  @MinLength(6)
  password: string;

  @ApiProperty({ example: 'John Doe' })
  @IsNotEmpty()
  fullName: string;

  @ApiProperty({ example: 'male', required: false })
  @IsOptional()
  @IsString()
  gender?: string;

  @ApiProperty({ example: '+1234567890', required: false })
  @IsOptional()
  @IsString()
  phoneNumber?: string;

  @ApiProperty({ example: 'About you text', required: false })
  @IsOptional()
  @IsString()
  aboutYou?: string;

  @ApiProperty({ example: 'cv.link', required: false })
  @IsOptional()
  @IsString()
  cv?: string;

  @ApiProperty({ example: 'image.link', required: false })
  @IsOptional()
  @IsString()
  image?: string;

  @ApiProperty({ example: '123 Main St', required: false })
  @IsOptional()
  @IsString()
  address?: string;

  @ApiProperty({ example: 'University Name', required: false })
  @IsOptional()
  @IsString()
  university?: string;

  @ApiProperty({ example: 'student@example.com', required: false })
  @IsOptional()
  @IsEmail()
  personalEmail?: string;

  @ApiProperty({ example: 'Some attributes', required: false })
  @IsOptional()
  @IsString()
  attributes?: string;

  @ApiProperty({ example: 2, required: false })
  @IsOptional()
  role?: number;
}
