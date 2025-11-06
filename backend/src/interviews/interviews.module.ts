import { ApplicationsModule } from '../applications/applications.module';
import { Module } from '@nestjs/common';
import { InterviewsService } from './interviews.service';
import { InterviewsController } from './interviews.controller';
import { RelationalInterviewPersistenceModule } from './infrastructure/persistence/relational/relational-persistence.module';

@Module({
  imports: [
    ApplicationsModule,

    // import modules, etc.
    RelationalInterviewPersistenceModule,
  ],
  controllers: [InterviewsController],
  providers: [InterviewsService],
  exports: [InterviewsService, RelationalInterviewPersistenceModule],
})
export class InterviewsModule {}
