import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { RecommendationEntity } from '../entities/recommendation.entity';
import { NullableType } from '../../../../../utils/types/nullable.type';
import { Recommendation } from '../../../../domain/recommendation';
import { RecommendationRepository } from '../../recommendation.repository';
import { RecommendationMapper } from '../mappers/recommendation.mapper';
import { IPaginationOptions } from '../../../../../utils/types/pagination-options';

@Injectable()
export class RecommendationRelationalRepository
  implements RecommendationRepository
{
  constructor(
    @InjectRepository(RecommendationEntity)
    private readonly recommendationRepository: Repository<RecommendationEntity>,
  ) {}

  async create(data: Recommendation): Promise<Recommendation> {
    const persistenceModel = RecommendationMapper.toPersistence(data);
    const newEntity = await this.recommendationRepository.save(
      this.recommendationRepository.create(persistenceModel),
    );
    return RecommendationMapper.toDomain(newEntity);
  }

  async findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<Recommendation[]> {
    const entities = await this.recommendationRepository.find({
      skip: (paginationOptions.page - 1) * paginationOptions.limit,
      take: paginationOptions.limit,
    });

    return entities.map((entity) => RecommendationMapper.toDomain(entity));
  }

  async findById(
    id: Recommendation['id'],
  ): Promise<NullableType<Recommendation>> {
    const entity = await this.recommendationRepository.findOne({
      where: { id },
    });

    return entity ? RecommendationMapper.toDomain(entity) : null;
  }

  async findByIds(ids: Recommendation['id'][]): Promise<Recommendation[]> {
    const entities = await this.recommendationRepository.find({
      where: { id: In(ids) },
    });

    return entities.map((entity) => RecommendationMapper.toDomain(entity));
  }

  async update(
    id: Recommendation['id'],
    payload: Partial<Recommendation>,
  ): Promise<Recommendation> {
    const entity = await this.recommendationRepository.findOne({
      where: { id },
    });

    if (!entity) {
      throw new Error('Record not found');
    }

    const updatedEntity = await this.recommendationRepository.save(
      this.recommendationRepository.create(
        RecommendationMapper.toPersistence({
          ...RecommendationMapper.toDomain(entity),
          ...payload,
        }),
      ),
    );

    return RecommendationMapper.toDomain(updatedEntity);
  }

  async remove(id: Recommendation['id']): Promise<void> {
    await this.recommendationRepository.delete(id);
  }
}
