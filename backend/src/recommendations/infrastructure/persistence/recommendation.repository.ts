import { DeepPartial } from '../../../utils/types/deep-partial.type';
import { NullableType } from '../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../utils/types/pagination-options';
import { Recommendation } from '../../domain/recommendation';

export abstract class RecommendationRepository {
  abstract create(
    data: Omit<Recommendation, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<Recommendation>;

  abstract findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<Recommendation[]>;

  abstract findById(
    id: Recommendation['id'],
  ): Promise<NullableType<Recommendation>>;

  abstract findByIds(ids: Recommendation['id'][]): Promise<Recommendation[]>;

  abstract update(
    id: Recommendation['id'],
    payload: DeepPartial<Recommendation>,
  ): Promise<Recommendation | null>;

  abstract remove(id: Recommendation['id']): Promise<void>;
}
