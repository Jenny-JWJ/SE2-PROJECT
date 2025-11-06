import { Internship } from '../../../../domain/internship';

import { UserMapper } from '../../../../../users/infrastructure/persistence/relational/mappers/user.mapper';

import { InternshipEntity } from '../entities/internship.entity';

export class InternshipMapper {
  static toDomain(raw: InternshipEntity): Internship {
    const domainEntity = new Internship();

    if (raw.company) {
      domainEntity.company = UserMapper.toDomain(raw.company);
    }

    domainEntity.optionalSkills = raw.optionalSkills;

    domainEntity.requiredSkills = raw.requiredSkills;

    domainEntity.endDate = raw.endDate;

    domainEntity.startDate = raw.startDate;

    domainEntity.duration = raw.duration;

    domainEntity.salary = raw.salary;

    domainEntity.type = raw.type;

    domainEntity.description = raw.description;

    domainEntity.title = raw.title;

    domainEntity.title = raw.title;

    domainEntity.id = raw.id;
    domainEntity.createdAt = raw.createdAt;
    domainEntity.updatedAt = raw.updatedAt;

    return domainEntity;
  }

  static toPersistence(domainEntity: Internship): InternshipEntity {
    const persistenceEntity = new InternshipEntity();

    if (domainEntity.company) {
      persistenceEntity.company = UserMapper.toPersistence(
        domainEntity.company,
      );
    }

    persistenceEntity.optionalSkills = domainEntity.optionalSkills;

    persistenceEntity.requiredSkills = domainEntity.requiredSkills;

    persistenceEntity.endDate = domainEntity.endDate;

    persistenceEntity.startDate = domainEntity.startDate;

    persistenceEntity.duration = domainEntity.duration;

    persistenceEntity.salary = domainEntity.salary;

    persistenceEntity.type = domainEntity.type;

    persistenceEntity.description = domainEntity.description;

    persistenceEntity.title = domainEntity.title;

    persistenceEntity.title = domainEntity.title;

    if (domainEntity.id) {
      persistenceEntity.id = domainEntity.id;
    }
    persistenceEntity.createdAt = domainEntity.createdAt;
    persistenceEntity.updatedAt = domainEntity.updatedAt;

    return persistenceEntity;
  }
}
