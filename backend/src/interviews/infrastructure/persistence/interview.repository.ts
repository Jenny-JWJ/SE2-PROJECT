import { DeepPartial } from '../../../utils/types/deep-partial.type';
import { NullableType } from '../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../utils/types/pagination-options';
import { Interview } from '../../domain/interview';

export abstract class InterviewRepository {
  abstract create(
    data: Omit<Interview, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<Interview>;

  abstract findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<Interview[]>;

  abstract findById(id: Interview['id']): Promise<NullableType<Interview>>;

  abstract findByIds(ids: Interview['id'][]): Promise<Interview[]>;

  abstract update(
    id: Interview['id'],
    payload: DeepPartial<Interview>,
  ): Promise<Interview | null>;

  abstract remove(id: Interview['id']): Promise<void>;
}
