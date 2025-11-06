import { Exclude, Expose } from 'class-transformer';
import { FileType } from '../../files/domain/file';
import { Role } from '../../roles/domain/role';
import { Status } from '../../statuses/domain/status';
import { ApiProperty } from '@nestjs/swagger';

const idType = Number;

export class User {
  @ApiProperty({
    type: () => String,
    nullable: true,
  })
  cv?: string | null;

  @ApiProperty({
    type: () => String,
    nullable: true,
  })
  image?: string | null;

  @ApiProperty({
    type: idType,
  })
  id: number | string;

  @ApiProperty({
    type: String,
    example: 'john.doe@example.com',
  })
  @Expose({ groups: ['me', 'admin'] })
  email: string | null;

  @Exclude({ toPlainOnly: true })
  password?: string;

  @ApiProperty({
    type: String,
    example: 'email',
  })
  @Expose({ groups: ['me', 'admin'] })
  provider: string;

  @ApiProperty({
    type: String,
    example: '1234567890',
  })
  @ApiProperty({
    type: String,
    example: 'John Doe',
  })
  fullName: string | null;

  @ApiProperty({
    type: () => FileType,
  })
  curriculum?: FileType | null;

  @ApiProperty({
    type: () => Role,
  })
  role?: Role | null;

  @ApiProperty({
    type: () => Status,
  })
  status?: Status;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiProperty()
  deletedAt: Date;

  @ApiProperty({
    type: String,
    example: 'male',
  })
  gender?: string;

  @ApiProperty({
    type: String,
    example: '+1234567890',
  })
  phoneNumber?: string;

  @ApiProperty({
    type: String,
    example: 'About you text',
  })
  aboutYou?: string;

  @ApiProperty({
    type: String,
    example: '123 Main St',
  })
  address?: string;

  @ApiProperty({
    type: String,
    example: 'University Name',
  })
  university?: string;

  @ApiProperty({
    type: String,
    example: 'student@example.com',
  })
  personalEmail?: string;

  @ApiProperty({
    type: String,
    example: 'Some attributes',
  })
  attributes?: string;
}
