import { DeepPartial } from '../../../utils/types/deep-partial.type';
import { NullableType } from '../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../utils/types/pagination-options';
import { Application } from '../../domain/application';

export abstract class ApplicationRepository {
  abstract create(
    data: Omit<Application, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<Application>;

  abstract findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<Application[]>;

  abstract findById(id: Application['id']): Promise<NullableType<Application>>;

  abstract findAllByUser(userId: number): Promise<Application[]>;

  abstract findAllByCompany(companyId: number): Promise<Application[]>;

  abstract findByIds(ids: Application['id'][]): Promise<Application[]>;

  abstract update(
    id: Application['id'],
    payload: DeepPartial<Application>,
  ): Promise<Application | null>;

  abstract remove(id: Application['id']): Promise<void>;
}
