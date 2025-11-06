import { UserEntity } from '../../../../../users/infrastructure/persistence/relational/entities/user.entity';

import { InternshipEntity } from '../../../../../internships/infrastructure/persistence/relational/entities/internship.entity';

import {
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  Column,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { EntityRelationalHelper } from '../../../../../utils/relational-entity-helper';
import { QuestionnaireEntity } from '../../../../../questionnaires/infrastructure/persistence/relational/entities/questionnaire.entity';
import { InterviewEntity } from '../../../../../interviews/infrastructure/persistence/relational/entities/interview.entity';

@Entity({
  name: 'application',
})
export class ApplicationEntity extends EntityRelationalHelper {
  @Column({
    nullable: true,
    type: String,
  })
  status?: string | null;

  @ManyToOne(() => UserEntity, { eager: true, nullable: true })
  student?: UserEntity | null;

  @ManyToOne(() => InternshipEntity, { eager: true, nullable: true })
  internship?: InternshipEntity | null;

  @Column({
    nullable: true,
    type: String,
  })
  motivationText?: string | null;

  @OneToMany(
    () => QuestionnaireEntity,
    (questionnaires) => questionnaires.application,
  )
  questionnaires?: QuestionnaireEntity | null;

  @OneToMany(() => InterviewEntity, (interviews) => interviews.application)
  interviews?: InterviewEntity | null;

  @PrimaryGeneratedColumn('uuid')
  id: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
