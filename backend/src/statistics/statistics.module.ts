import { Module } from '@nestjs/common';
import { StatisticsService } from './statistics.service';
import { StatisticsController } from './statistics.controller';
import { RelationalStatisticPersistenceModule } from './infrastructure/persistence/relational/relational-persistence.module';
import { UsersModule } from '../users/users.module';
import { InternshipsModule } from '../internships/internships.module';
import { ApplicationsModule } from '../applications/applications.module';
import { ComplaintsModule } from '../complaints/complaints.module';
import { FeedbacksModule } from '../feedbacks/feedbacks.module';

@Module({
  imports: [
    RelationalStatisticPersistenceModule,
    UsersModule,
    InternshipsModule,
    ApplicationsModule,
    ComplaintsModule,
    FeedbacksModule,
  ],
  controllers: [StatisticsController],
  providers: [StatisticsService],
  exports: [StatisticsService, RelationalStatisticPersistenceModule],
})
export class StatisticsModule {}
