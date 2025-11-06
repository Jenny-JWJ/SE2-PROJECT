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
  name: 'complaint',
})
export class ComplaintEntity extends EntityRelationalHelper {
  @Column({
    nullable: true,
    type: String,
  })
  title?: string | null;

  @ManyToOne(() => ApplicationEntity, { eager: true, nullable: true })
  application?: ApplicationEntity | null;

  @Column({
    nullable: true,
    type: String,
  })
  description?: string | null;

  @PrimaryGeneratedColumn('uuid')
  id: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
