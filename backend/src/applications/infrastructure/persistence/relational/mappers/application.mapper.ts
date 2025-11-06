import { Application } from '../../../../domain/application';

import { UserMapper } from '../../../../../users/infrastructure/persistence/relational/mappers/user.mapper';

import { InternshipMapper } from '../../../../../internships/infrastructure/persistence/relational/mappers/internship.mapper';

import { ApplicationEntity } from '../entities/application.entity';
import { QuestionnaireMapper } from '../../../../../questionnaires/infrastructure/persistence/relational/mappers/questionnaire.mapper';
import { InterviewMapper } from '../../../../../interviews/infrastructure/persistence/relational/mappers/interview.mapper';

export class ApplicationMapper {
  static toDomain(raw: ApplicationEntity): Application {
    const domainEntity = new Application();
    domainEntity.status = raw.status;

    if (raw.student) {
      domainEntity.student = UserMapper.toDomain(raw.student);
    } else if (raw.student === null) {
      domainEntity.student = null;
    }

    if (raw.internship) {
      domainEntity.internship = InternshipMapper.toDomain(raw.internship);
    } else if (raw.internship === null) {
      domainEntity.internship = null;
    }

    if (raw.questionnaires) {
      domainEntity.questionnaires = raw.questionnaires;
    } else if (raw.questionnaires === null) {
      domainEntity.questionnaires = null;
    }

    if (raw.interviews) {
      domainEntity.interviews = raw.interviews;
    } else if (raw.interviews === null) {
      domainEntity.interviews = null;
    }

    domainEntity.motivationText = raw.motivationText;

    domainEntity.id = raw.id;
    domainEntity.createdAt = raw.createdAt;
    domainEntity.updatedAt = raw.updatedAt;

    return domainEntity;
  }

  static toPersistence(domainEntity: Application): ApplicationEntity {
    const persistenceEntity = new ApplicationEntity();
    persistenceEntity.status = domainEntity.status;

    if (domainEntity.student) {
      persistenceEntity.student = UserMapper.toPersistence(
        domainEntity.student,
      );
    } else if (domainEntity.student === null) {
      persistenceEntity.student = null;
    }

    if (domainEntity.internship) {
      persistenceEntity.internship = InternshipMapper.toPersistence(
        domainEntity.internship,
      );
    } else if (domainEntity.internship === null) {
      persistenceEntity.internship = null;
    }

    if (domainEntity.questionnaires) {
      persistenceEntity.questionnaires = QuestionnaireMapper.toPersistence(
        domainEntity.questionnaires,
      );
    } else if (domainEntity.questionnaires === null) {
      persistenceEntity.questionnaires = null;
    }

    if (domainEntity.interviews) {
      persistenceEntity.interviews = InterviewMapper.toPersistence(
        domainEntity.interviews,
      );
    } else if (domainEntity.interviews === null) {
      persistenceEntity.interviews = null;
    }

    persistenceEntity.motivationText = domainEntity.motivationText;

    if (domainEntity.id) {
      persistenceEntity.id = domainEntity.id;
    }
    persistenceEntity.createdAt = domainEntity.createdAt;
    persistenceEntity.updatedAt = domainEntity.updatedAt;

    return persistenceEntity;
  }
}
