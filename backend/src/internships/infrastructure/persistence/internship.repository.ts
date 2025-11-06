import { DeepPartial } from '../../../utils/types/deep-partial.type';
import { NullableType } from '../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../utils/types/pagination-options';
import { Internship } from '../../domain/internship';

export abstract class InternshipRepository {
  abstract create(
    data: Omit<Internship, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<Internship>;

  abstract findAll(): Promise<Internship[]>;

  abstract findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<Internship[]>;

  abstract findById(id: Internship['id']): Promise<NullableType<Internship>>;

  abstract findByIds(ids: Internship['id'][]): Promise<Internship[]>;

  abstract update(
    id: Internship['id'],
    payload: DeepPartial<Internship>,
  ): Promise<Internship | null>;

  abstract findByCompanyId(companyId: number): Promise<Internship[]>;

  abstract remove(id: Internship['id']): Promise<void>;
}
