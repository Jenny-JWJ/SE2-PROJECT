import { Interview } from '../../../../domain/interview';

import { ApplicationMapper } from '../../../../../applications/infrastructure/persistence/relational/mappers/application.mapper';

import { InterviewEntity } from '../entities/interview.entity';

export class InterviewMapper {
  static toDomain(raw: InterviewEntity): Interview {
    const domainEntity = new Interview();
    domainEntity.date = raw.date;

    domainEntity.description = raw.description;

    domainEntity.link = raw.link;

    domainEntity.title = raw.title;

    if (raw.application) {
      domainEntity.application = ApplicationMapper.toDomain(raw.application);
    } else if (raw.application === null) {
      domainEntity.application = null;
    }

    domainEntity.passed = raw.passed;

    domainEntity.location = raw.location;

    domainEntity.id = raw.id;
    domainEntity.createdAt = raw.createdAt;
    domainEntity.updatedAt = raw.updatedAt;

    return domainEntity;
  }

  static toPersistence(domainEntity: Interview): InterviewEntity {
    const persistenceEntity = new InterviewEntity();
    persistenceEntity.date = domainEntity.date;

    persistenceEntity.description = domainEntity.description;

    persistenceEntity.link = domainEntity.link;

    persistenceEntity.title = domainEntity.title;

    if (domainEntity.application) {
      persistenceEntity.application = ApplicationMapper.toPersistence(
        domainEntity.application,
      );
    } else if (domainEntity.application === null) {
      persistenceEntity.application = null;
    }

    persistenceEntity.passed = domainEntity.passed;

    persistenceEntity.location = domainEntity.location;

    if (domainEntity.id) {
      persistenceEntity.id = domainEntity.id;
    }
    persistenceEntity.createdAt = domainEntity.createdAt;
    persistenceEntity.updatedAt = domainEntity.updatedAt;

    return persistenceEntity;
  }
}
