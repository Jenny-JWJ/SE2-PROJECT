import { ApplicationEntity } from '../../../../../applications/infrastructure/persistence/relational/entities/application.entity';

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
  name: 'interview',
})
export class InterviewEntity extends EntityRelationalHelper {
  @Column({
    nullable: true,
    type: String,
  })
  date?: string | null;

  @Column({
    nullable: true,
    type: String,
  })
  description?: string | null;

  @Column({
    nullable: true,
    type: String,
  })
  link?: string | null;

  @Column({
    nullable: true,
    type: String,
  })
  title?: string | null;

  @ManyToOne(() => ApplicationEntity, { eager: true, nullable: true })
  application?: ApplicationEntity | null;

  @Column({
    nullable: true,
    type: Boolean,
  })
  passed?: boolean | null;

  @Column({
    nullable: true,
    type: String,
  })
  location?: string | null;

  @PrimaryGeneratedColumn('uuid')
  id: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
