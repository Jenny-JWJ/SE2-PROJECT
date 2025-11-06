import { User } from '../../users/domain/user';
import { Internship } from '../../internships/domain/internship';
import { ApiProperty } from '@nestjs/swagger';
import { Questionnaire } from '../../questionnaires/domain/questionnaire';
import { Interview } from '../../interviews/domain/interview';

export class Application {
  @ApiProperty({
    type: () => String,
    nullable: true,
  })
  status?: string | null;

  @ApiProperty({
    type: () => User,
    nullable: true,
  })
  student?: User | null;

  @ApiProperty({
    type: () => Internship,
    nullable: true,
  })
  internship?: Internship | null;

  @ApiProperty({
    type: () => Questionnaire,
    nullable: true,
  })
  questionnaires?: Questionnaire | null;

  @ApiProperty({
    type: () => Interview,
    nullable: true,
  })
  interviews?: Interview | null;

  @ApiProperty({
    type: () => String,
    nullable: true,
  })
  motivationText?: string | null;

  @ApiProperty({
    type: String,
  })
  id: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
