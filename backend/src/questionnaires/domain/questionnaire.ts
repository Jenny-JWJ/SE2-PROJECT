import { Application } from '../../applications/domain/application';
import { ApiProperty } from '@nestjs/swagger';

export class Questionnaire {
  @ApiProperty({
    type: () => String,
    nullable: true,
  })
  date?: string | null;

  @ApiProperty({
    type: () => String,
    nullable: true,
  })
  description?: string | null;

  @ApiProperty({
    type: () => Application,
    nullable: true,
  })
  application?: Application | null;

  @ApiProperty({
    type: () => Boolean,
    nullable: true,
  })
  passed?: boolean | null;

  @ApiProperty({
    type: () => String,
    nullable: true,
  })
  link?: string | null;

  @ApiProperty({
    type: () => String,
    nullable: true,
  })
  name?: string | null;

  @ApiProperty({
    type: String,
  })
  id: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
