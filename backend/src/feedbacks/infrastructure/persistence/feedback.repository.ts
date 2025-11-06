import { DeepPartial } from '../../../utils/types/deep-partial.type';
import { NullableType } from '../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../utils/types/pagination-options';
import { Feedback } from '../../domain/feedback';

export abstract class FeedbackRepository {
  abstract create(
    data: Omit<Feedback, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<Feedback>;

  abstract findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<Feedback[]>;

  abstract findById(id: Feedback['id']): Promise<NullableType<Feedback>>;

  abstract findByIds(ids: Feedback['id'][]): Promise<Feedback[]>;

  abstract update(
    id: Feedback['id'],
    payload: DeepPartial<Feedback>,
  ): Promise<Feedback | null>;

  abstract remove(id: Feedback['id']): Promise<void>;
}
