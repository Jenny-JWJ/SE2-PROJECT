import { Recommendation } from '../../../../domain/recommendation';
import { RecommendationEntity } from '../entities/recommendation.entity';

export class RecommendationMapper {
  static toDomain(raw: RecommendationEntity): Recommendation {
    const domainEntity = new Recommendation();
    domainEntity.id = raw.id;
    domainEntity.createdAt = raw.createdAt;
    domainEntity.updatedAt = raw.updatedAt;

    return domainEntity;
  }

  static toPersistence(domainEntity: Recommendation): RecommendationEntity {
    const persistenceEntity = new RecommendationEntity();
    if (domainEntity.id) {
      persistenceEntity.id = domainEntity.id;
    }
    persistenceEntity.createdAt = domainEntity.createdAt;
    persistenceEntity.updatedAt = domainEntity.updatedAt;

    return persistenceEntity;
  }
}
