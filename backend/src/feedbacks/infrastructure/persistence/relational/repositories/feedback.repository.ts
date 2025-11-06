import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { FeedbackEntity } from '../entities/feedback.entity';
import { NullableType } from '../../../../../utils/types/nullable.type';
import { Feedback } from '../../../../domain/feedback';
import { FeedbackRepository } from '../../feedback.repository';
import { FeedbackMapper } from '../mappers/feedback.mapper';
import { IPaginationOptions } from '../../../../../utils/types/pagination-options';

@Injectable()
export class FeedbackRelationalRepository implements FeedbackRepository {
  constructor(
    @InjectRepository(FeedbackEntity)
    private readonly feedbackRepository: Repository<FeedbackEntity>,
  ) {}

  async create(data: Feedback): Promise<Feedback> {
    const persistenceModel = FeedbackMapper.toPersistence(data);
    const newEntity = await this.feedbackRepository.save(
      this.feedbackRepository.create(persistenceModel),
    );
    return FeedbackMapper.toDomain(newEntity);
  }

  async findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<Feedback[]> {
    const entities = await this.feedbackRepository.find({
      skip: (paginationOptions.page - 1) * paginationOptions.limit,
      take: paginationOptions.limit,
    });

    return entities.map((entity) => FeedbackMapper.toDomain(entity));
  }

  async findById(id: Feedback['id']): Promise<NullableType<Feedback>> {
    const entity = await this.feedbackRepository.findOne({
      where: { id },
    });

    return entity ? FeedbackMapper.toDomain(entity) : null;
  }

  async findByIds(ids: Feedback['id'][]): Promise<Feedback[]> {
    const entities = await this.feedbackRepository.find({
      where: { id: In(ids) },
    });

    return entities.map((entity) => FeedbackMapper.toDomain(entity));
  }

  async update(
    id: Feedback['id'],
    payload: Partial<Feedback>,
  ): Promise<Feedback> {
    const entity = await this.feedbackRepository.findOne({
      where: { id },
    });

    if (!entity) {
      throw new Error('Record not found');
    }

    const updatedEntity = await this.feedbackRepository.save(
      this.feedbackRepository.create(
        FeedbackMapper.toPersistence({
          ...FeedbackMapper.toDomain(entity),
          ...payload,
        }),
      ),
    );

    return FeedbackMapper.toDomain(updatedEntity);
  }

  async remove(id: Feedback['id']): Promise<void> {
    await this.feedbackRepository.delete(id);
  }
}
