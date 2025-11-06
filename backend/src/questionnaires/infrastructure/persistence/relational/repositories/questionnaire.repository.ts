import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { QuestionnaireEntity } from '../entities/questionnaire.entity';
import { NullableType } from '../../../../../utils/types/nullable.type';
import { Questionnaire } from '../../../../domain/questionnaire';
import { QuestionnaireRepository } from '../../questionnaire.repository';
import { QuestionnaireMapper } from '../mappers/questionnaire.mapper';
import { IPaginationOptions } from '../../../../../utils/types/pagination-options';

@Injectable()
export class QuestionnaireRelationalRepository
  implements QuestionnaireRepository
{
  constructor(
    @InjectRepository(QuestionnaireEntity)
    private readonly questionnaireRepository: Repository<QuestionnaireEntity>,
  ) {}

  async create(data: Questionnaire): Promise<Questionnaire> {
    const persistenceModel = QuestionnaireMapper.toPersistence(data);
    const newEntity = await this.questionnaireRepository.save(
      this.questionnaireRepository.create(persistenceModel),
    );
    return QuestionnaireMapper.toDomain(newEntity);
  }

  async findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<Questionnaire[]> {
    const entities = await this.questionnaireRepository.find({
      skip: (paginationOptions.page - 1) * paginationOptions.limit,
      take: paginationOptions.limit,
    });

    return entities.map((entity) => QuestionnaireMapper.toDomain(entity));
  }

  async findById(
    id: Questionnaire['id'],
  ): Promise<NullableType<Questionnaire>> {
    const entity = await this.questionnaireRepository.findOne({
      where: { id },
    });

    return entity ? QuestionnaireMapper.toDomain(entity) : null;
  }

  async findByIds(ids: Questionnaire['id'][]): Promise<Questionnaire[]> {
    const entities = await this.questionnaireRepository.find({
      where: { id: In(ids) },
    });

    return entities.map((entity) => QuestionnaireMapper.toDomain(entity));
  }

  async update(
    id: Questionnaire['id'],
    payload: Partial<Questionnaire>,
  ): Promise<Questionnaire> {
    const entity = await this.questionnaireRepository.findOne({
      where: { id },
    });

    if (!entity) {
      throw new Error('Record not found');
    }

    const updatedEntity = await this.questionnaireRepository.save(
      this.questionnaireRepository.create(
        QuestionnaireMapper.toPersistence({
          ...QuestionnaireMapper.toDomain(entity),
          ...payload,
        }),
      ),
    );

    return QuestionnaireMapper.toDomain(updatedEntity);
  }

  async remove(id: Questionnaire['id']): Promise<void> {
    await this.questionnaireRepository.delete(id);
  }
}
