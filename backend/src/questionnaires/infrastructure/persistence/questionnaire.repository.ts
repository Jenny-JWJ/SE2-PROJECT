import { DeepPartial } from '../../../utils/types/deep-partial.type';
import { NullableType } from '../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../utils/types/pagination-options';
import { Questionnaire } from '../../domain/questionnaire';

export abstract class QuestionnaireRepository {
  abstract create(
    data: Omit<Questionnaire, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<Questionnaire>;

  abstract findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<Questionnaire[]>;

  abstract findById(
    id: Questionnaire['id'],
  ): Promise<NullableType<Questionnaire>>;

  abstract findByIds(ids: Questionnaire['id'][]): Promise<Questionnaire[]>;

  abstract update(
    id: Questionnaire['id'],
    payload: DeepPartial<Questionnaire>,
  ): Promise<Questionnaire | null>;

  abstract remove(id: Questionnaire['id']): Promise<void>;
}
