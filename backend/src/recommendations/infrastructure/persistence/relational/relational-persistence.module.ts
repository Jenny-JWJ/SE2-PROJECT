import { Module } from '@nestjs/common';
import { RecommendationRepository } from '../recommendation.repository';
import { RecommendationRelationalRepository } from './repositories/recommendation.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RecommendationEntity } from './entities/recommendation.entity';

@Module({
  imports: [TypeOrmModule.forFeature([RecommendationEntity])],
  providers: [
    {
      provide: RecommendationRepository,
      useClass: RecommendationRelationalRepository,
    },
  ],
  exports: [RecommendationRepository],
})
export class RelationalRecommendationPersistenceModule {}
