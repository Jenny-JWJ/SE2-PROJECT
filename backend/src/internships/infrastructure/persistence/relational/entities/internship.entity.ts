import { UserEntity } from '../../../../../users/infrastructure/persistence/relational/entities/user.entity';

import {
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  Column,
  ManyToOne,
} from 'typeorm';
import { EntityRelationalHelper } from '../../../../../utils/relational-entity-helper';

@Entity({
  name: 'internship',
})
export class InternshipEntity extends EntityRelationalHelper {
  @ManyToOne(() => UserEntity, { eager: true, nullable: false })
  company: UserEntity;

  @Column({
    nullable: true,
    type: String,
  })
  optionalSkills?: string | null;

  @Column({
    nullable: false,
    type: String,
  })
  requiredSkills: string;

  @Column({
    nullable: false,
    type: String,
  })
  endDate: string;

  @Column({
    nullable: false,
    type: String,
  })
  startDate: string;

  @Column({
    nullable: false,
    type: String,
  })
  duration: string;

  @Column({
    nullable: false,
    type: String,
  })
  salary: string;

  @Column({
    nullable: false,
    type: String,
  })
  type: string;

  @Column({
    nullable: false,
    type: String,
  })
  description: string;

  @Column({
    nullable: false,
    type: String,
  })
  title: string;

  @PrimaryGeneratedColumn('uuid')
  id: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
