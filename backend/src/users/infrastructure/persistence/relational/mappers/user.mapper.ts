import { FileEntity } from '../../../../../files/infrastructure/persistence/relational/entities/file.entity';

import { FileMapper } from '../../../../../files/infrastructure/persistence/relational/mappers/file.mapper';
import { RoleEntity } from '../../../../../roles/infrastructure/persistence/relational/entities/role.entity';
import { StatusEntity } from '../../../../../statuses/infrastructure/persistence/relational/entities/status.entity';
import { User } from '../../../../domain/user';
import { UserEntity } from '../entities/user.entity';

export class UserMapper {
  static toDomain(raw: UserEntity): User {
    const domainEntity = new User();
    domainEntity.cv = raw.cv;

    domainEntity.image = raw.image;

    domainEntity.id = raw.id;
    domainEntity.email = raw.email;
    domainEntity.password = raw.password;
    domainEntity.provider = raw.provider;
    domainEntity.fullName = raw.fullName;
    if (raw.curriculum) {
      domainEntity.curriculum = FileMapper.toDomain(raw.curriculum);
    }
    domainEntity.role = raw.role;
    domainEntity.status = raw.status;
    domainEntity.createdAt = raw.createdAt;
    domainEntity.updatedAt = raw.updatedAt;
    domainEntity.deletedAt = raw.deletedAt;
    domainEntity.gender = raw.gender;
    domainEntity.phoneNumber = raw.phoneNumber;
    domainEntity.aboutYou = raw.aboutYou;
    domainEntity.address = raw.address;
    domainEntity.university = raw.university;
    domainEntity.personalEmail = raw.personalEmail;
    domainEntity.attributes = raw.attributes;
    return domainEntity;
  }

  static toPersistence(domainEntity: User): UserEntity {
    let role: RoleEntity | undefined = undefined;

    if (domainEntity.role) {
      role = new RoleEntity();
      role.id = Number(domainEntity.role.id);
    }

    let curriculum: FileEntity | undefined | null = undefined;

    if (domainEntity.curriculum) {
      curriculum = new FileEntity();
      curriculum.id = domainEntity.curriculum.id;
      curriculum.path = domainEntity.curriculum.path;
    } else if (domainEntity.curriculum === null) {
      curriculum = null;
    }

    let status: StatusEntity | undefined = undefined;

    if (domainEntity.status) {
      status = new StatusEntity();
      status.id = Number(domainEntity.status.id);
    }

    const persistenceEntity = new UserEntity();

    persistenceEntity.cv = domainEntity.cv;

    persistenceEntity.image = domainEntity.image;

    if (domainEntity.id && typeof domainEntity.id === 'number') {
      persistenceEntity.id = domainEntity.id;
    }
    persistenceEntity.email = domainEntity.email;
    persistenceEntity.password = domainEntity.password;
    persistenceEntity.provider = domainEntity.provider;
    persistenceEntity.fullName = domainEntity.fullName;
    persistenceEntity.curriculum = curriculum;
    persistenceEntity.role = role;
    persistenceEntity.status = status;
    persistenceEntity.createdAt = domainEntity.createdAt;
    persistenceEntity.updatedAt = domainEntity.updatedAt;
    persistenceEntity.deletedAt = domainEntity.deletedAt;
    persistenceEntity.gender = domainEntity.gender;
    persistenceEntity.phoneNumber = domainEntity.phoneNumber;
    persistenceEntity.aboutYou = domainEntity.aboutYou;
    persistenceEntity.address = domainEntity.address;
    persistenceEntity.university = domainEntity.university;
    persistenceEntity.personalEmail = domainEntity.personalEmail;
    persistenceEntity.attributes = domainEntity.attributes;
    return persistenceEntity;
  }
}
