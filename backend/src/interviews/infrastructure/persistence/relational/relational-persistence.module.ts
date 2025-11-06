import { Module } from '@nestjs/common';
import { InterviewRepository } from '../interview.repository';
import { InterviewRelationalRepository } from './repositories/interview.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InterviewEntity } from './entities/interview.entity';

@Module({
  imports: [TypeOrmModule.forFeature([InterviewEntity])],
  providers: [
    {
      provide: InterviewRepository,
      useClass: InterviewRelationalRepository,
    },
  ],
  exports: [InterviewRepository],
})
export class RelationalInterviewPersistenceModule {}
