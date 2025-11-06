import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { ApplicationEntity } from '../entities/application.entity';
import { NullableType } from '../../../../../utils/types/nullable.type';
import { Application } from '../../../../domain/application';
import { ApplicationRepository } from '../../application.repository';
import { ApplicationMapper } from '../mappers/application.mapper';
import { IPaginationOptions } from '../../../../../utils/types/pagination-options';

@Injectable()
export class ApplicationRelationalRepository implements ApplicationRepository {
  constructor(
    @InjectRepository(ApplicationEntity)
    private readonly applicationRepository: Repository<ApplicationEntity>,
  ) {}

  async create(data: Application): Promise<Application> {
    const persistenceModel = ApplicationMapper.toPersistence(data);
    const newEntity = await this.applicationRepository.save(
      this.applicationRepository.create(persistenceModel),
    );
    return ApplicationMapper.toDomain(newEntity);
  }

  async findAllByCompany(companyId: number): Promise<Application[]> {
    const entities = await this.applicationRepository.find({
      where: {
        internship: {
          company: {
            id: companyId,
          },
        },
      },
      relations: [
        'internship',
        'internship.company',
        'interviews',
        'questionnaires',
      ],
    });

    return entities.map((entity) => ApplicationMapper.toDomain(entity));
  }

  async findAllByUser(userId: number): Promise<Application[]> {
    const entities = await this.applicationRepository.find({
      where: {
        student: {
          id: userId,
        },
      },
      relations: [
        'student',
        'internship',
        'internship.company',
        'interviews',
        'questionnaires',
      ],
    });

    return entities.map((entity) => ApplicationMapper.toDomain(entity));
  }

  async findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<Application[]> {
    const entities = await this.applicationRepository.find({
      skip: (paginationOptions.page - 1) * paginationOptions.limit,
      take: paginationOptions.limit,
      relations: [
        'student',
        'internship',
        'internship.company',
        'interviews',
        'questionnaires',
      ],
    });
    return entities.map((entity) => ApplicationMapper.toDomain(entity));
  }
  async findById(id: Application['id']): Promise<NullableType<Application>> {
    const entity = await this.applicationRepository.findOne({
      where: { id },
    });

    return entity ? ApplicationMapper.toDomain(entity) : null;
  }

  async findByIds(ids: Application['id'][]): Promise<Application[]> {
    const entities = await this.applicationRepository.find({
      where: { id: In(ids) },
    });

    return entities.map((entity) => ApplicationMapper.toDomain(entity));
  }

  async update(
    id: Application['id'],
    payload: Partial<Application>,
  ): Promise<Application> {
    const entity = await this.applicationRepository.findOne({
      where: { id },
    });

    if (!entity) {
      throw new Error('Record not found');
    }

    const updatedEntity = await this.applicationRepository.save(
      this.applicationRepository.create(
        ApplicationMapper.toPersistence({
          ...ApplicationMapper.toDomain(entity),
          ...payload,
        }),
      ),
    );

    return ApplicationMapper.toDomain(updatedEntity);
  }

  async remove(id: Application['id']): Promise<void> {
    await this.applicationRepository.delete(id);
  }
}
