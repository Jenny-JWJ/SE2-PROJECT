import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { InterviewEntity } from '../entities/interview.entity';
import { NullableType } from '../../../../../utils/types/nullable.type';
import { Interview } from '../../../../domain/interview';
import { InterviewRepository } from '../../interview.repository';
import { InterviewMapper } from '../mappers/interview.mapper';
import { IPaginationOptions } from '../../../../../utils/types/pagination-options';

@Injectable()
export class InterviewRelationalRepository implements InterviewRepository {
  constructor(
    @InjectRepository(InterviewEntity)
    private readonly interviewRepository: Repository<InterviewEntity>,
  ) {}

  async create(data: Interview): Promise<Interview> {
    const persistenceModel = InterviewMapper.toPersistence(data);
    const newEntity = await this.interviewRepository.save(
      this.interviewRepository.create(persistenceModel),
    );
    return InterviewMapper.toDomain(newEntity);
  }

  async findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<Interview[]> {
    const entities = await this.interviewRepository.find({
      skip: (paginationOptions.page - 1) * paginationOptions.limit,
      take: paginationOptions.limit,
    });

    return entities.map((entity) => InterviewMapper.toDomain(entity));
  }

  async findById(id: Interview['id']): Promise<NullableType<Interview>> {
    const entity = await this.interviewRepository.findOne({
      where: { id },
    });

    return entity ? InterviewMapper.toDomain(entity) : null;
  }

  async findByIds(ids: Interview['id'][]): Promise<Interview[]> {
    const entities = await this.interviewRepository.find({
      where: { id: In(ids) },
    });

    return entities.map((entity) => InterviewMapper.toDomain(entity));
  }

  async update(
    id: Interview['id'],
    payload: Partial<Interview>,
  ): Promise<Interview> {
    const entity = await this.interviewRepository.findOne({
      where: { id },
    });

    if (!entity) {
      throw new Error('Record not found');
    }

    const updatedEntity = await this.interviewRepository.save(
      this.interviewRepository.create(
        InterviewMapper.toPersistence({
          ...InterviewMapper.toDomain(entity),
          ...payload,
        }),
      ),
    );

    return InterviewMapper.toDomain(updatedEntity);
  }

  async remove(id: Interview['id']): Promise<void> {
    await this.interviewRepository.delete(id);
  }
}
