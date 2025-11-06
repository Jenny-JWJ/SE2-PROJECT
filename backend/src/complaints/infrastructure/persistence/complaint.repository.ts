import { DeepPartial } from '../../../utils/types/deep-partial.type';
import { NullableType } from '../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../utils/types/pagination-options';
import { Complaint } from '../../domain/complaint';

export abstract class ComplaintRepository {
  abstract create(
    data: Omit<Complaint, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<Complaint>;

  abstract findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<Complaint[]>;

  abstract findById(id: Complaint['id']): Promise<NullableType<Complaint>>;

  abstract findByIds(ids: Complaint['id'][]): Promise<Complaint[]>;

  abstract update(
    id: Complaint['id'],
    payload: DeepPartial<Complaint>,
  ): Promise<Complaint | null>;

  abstract remove(id: Complaint['id']): Promise<void>;
}
