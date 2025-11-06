import { User } from '../../users/domain/user';
import { ApiProperty } from '@nestjs/swagger';

export class Internship {
  @ApiProperty({
    type: () => User,
    nullable: false,
  })
  company: User;

  @ApiProperty({
    type: () => String,
    nullable: true,
  })
  optionalSkills?: string | null;

  @ApiProperty({
    type: () => String,
    nullable: false,
  })
  requiredSkills: string;

  @ApiProperty({
    type: () => String,
    nullable: false,
  })
  endDate: string;

  @ApiProperty({
    type: () => String,
    nullable: false,
  })
  startDate: string;

  @ApiProperty({
    type: () => String,
    nullable: false,
  })
  duration: string;

  @ApiProperty({
    type: () => String,
    nullable: false,
  })
  salary: string;

  @ApiProperty({
    type: () => String,
    nullable: false,
  })
  type: string;

  @ApiProperty({
    type: () => String,
    nullable: false,
  })
  description: string;

  @ApiProperty({
    type: () => String,
    nullable: false,
  })
  title: string;

  @ApiProperty({
    type: String,
  })
  id: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
