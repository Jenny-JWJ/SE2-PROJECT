import { Module } from '@nestjs/common';
import { RecommendationsService } from './recommendations.service';
import { RecommendationsController } from './recommendations.controller';
import { RelationalRecommendationPersistenceModule } from './infrastructure/persistence/relational/relational-persistence.module';
import { UsersModule } from '../users/users.module';
import { InternshipsModule } from '../internships/internships.module';

@Module({
  imports: [
    RelationalRecommendationPersistenceModule,
    UsersModule,
    InternshipsModule,
  ],
  controllers: [RecommendationsController],
  providers: [RecommendationsService],
  exports: [RecommendationsService, RelationalRecommendationPersistenceModule],
})
export class RecommendationsModule {}
