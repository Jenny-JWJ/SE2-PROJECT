import { Module } from '@nestjs/common';
import { FeedbackRepository } from '../feedback.repository';
import { FeedbackRelationalRepository } from './repositories/feedback.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FeedbackEntity } from './entities/feedback.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FeedbackEntity])],
  providers: [
    {
      provide: FeedbackRepository,
      useClass: FeedbackRelationalRepository,
    },
  ],
  exports: [FeedbackRepository],
})
export class RelationalFeedbackPersistenceModule {}
