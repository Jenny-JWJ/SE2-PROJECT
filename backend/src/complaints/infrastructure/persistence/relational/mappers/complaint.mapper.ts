import { Complaint } from '../../../../domain/complaint';

import { ApplicationMapper } from '../../../../../applications/infrastructure/persistence/relational/mappers/application.mapper';

import { ComplaintEntity } from '../entities/complaint.entity';

export class ComplaintMapper {
  static toDomain(raw: ComplaintEntity): Complaint {
    const domainEntity = new Complaint();
    domainEntity.title = raw.title;

    if (raw.application) {
      domainEntity.application = ApplicationMapper.toDomain(raw.application);
    } else if (raw.application === null) {
      domainEntity.application = null;
    }

    domainEntity.description = raw.description;

    domainEntity.id = raw.id;
    domainEntity.createdAt = raw.createdAt;
    domainEntity.updatedAt = raw.updatedAt;

    return domainEntity;
  }

  static toPersistence(domainEntity: Complaint): ComplaintEntity {
    const persistenceEntity = new ComplaintEntity();
    persistenceEntity.title = domainEntity.title;

    if (domainEntity.application) {
      persistenceEntity.application = ApplicationMapper.toPersistence(
        domainEntity.application,
      );
    } else if (domainEntity.application === null) {
      persistenceEntity.application = null;
    }

    persistenceEntity.description = domainEntity.description;

    if (domainEntity.id) {
      persistenceEntity.id = domainEntity.id;
    }
    persistenceEntity.createdAt = domainEntity.createdAt;
    persistenceEntity.updatedAt = domainEntity.updatedAt;

    return persistenceEntity;
  }
}
