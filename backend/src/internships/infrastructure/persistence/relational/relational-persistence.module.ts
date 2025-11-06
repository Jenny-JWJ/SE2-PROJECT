import { Module } from '@nestjs/common';
import { InternshipRepository } from '../internship.repository';
import { InternshipRelationalRepository } from './repositories/internship.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InternshipEntity } from './entities/internship.entity';

@Module({
  imports: [TypeOrmModule.forFeature([InternshipEntity])],
  providers: [
    {
      provide: InternshipRepository,
      useClass: InternshipRelationalRepository,
    },
  ],
  exports: [InternshipRepository],
})
export class RelationalInternshipPersistenceModule {}
