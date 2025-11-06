import { Questionnaire } from '../../../../domain/questionnaire';

import { ApplicationMapper } from '../../../../../applications/infrastructure/persistence/relational/mappers/application.mapper';

import { QuestionnaireEntity } from '../entities/questionnaire.entity';

export class QuestionnaireMapper {
  static toDomain(raw: QuestionnaireEntity): Questionnaire {
    const domainEntity = new Questionnaire();
    domainEntity.date = raw.date;

    domainEntity.description = raw.description;

    if (raw.application) {
      domainEntity.application = ApplicationMapper.toDomain(raw.application);
    } else if (raw.application === null) {
      domainEntity.application = null;
    }

    domainEntity.passed = raw.passed;

    domainEntity.link = raw.link;

    domainEntity.name = raw.name;

    domainEntity.id = raw.id;
    domainEntity.createdAt = raw.createdAt;
    domainEntity.updatedAt = raw.updatedAt;

    return domainEntity;
  }

  static toPersistence(domainEntity: Questionnaire): QuestionnaireEntity {
    const persistenceEntity = new QuestionnaireEntity();
    persistenceEntity.date = domainEntity.date;

    persistenceEntity.description = domainEntity.description;

    if (domainEntity.application) {
      persistenceEntity.application = ApplicationMapper.toPersistence(
        domainEntity.application,
      );
    } else if (domainEntity.application === null) {
      persistenceEntity.application = null;
    }

    persistenceEntity.passed = domainEntity.passed;

    persistenceEntity.link = domainEntity.link;

    persistenceEntity.name = domainEntity.name;

    if (domainEntity.id) {
      persistenceEntity.id = domainEntity.id;
    }
    persistenceEntity.createdAt = domainEntity.createdAt;
    persistenceEntity.updatedAt = domainEntity.updatedAt;

    return persistenceEntity;
  }
}
