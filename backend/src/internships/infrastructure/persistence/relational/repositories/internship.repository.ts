import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { InternshipEntity } from '../entities/internship.entity';
import { NullableType } from '../../../../../utils/types/nullable.type';
import { Internship } from '../../../../domain/internship';
import { InternshipRepository } from '../../internship.repository';
import { InternshipMapper } from '../mappers/internship.mapper';
import { IPaginationOptions } from '../../../../../utils/types/pagination-options';

@Injectable()
export class InternshipRelationalRepository implements InternshipRepository {
  constructor(
    @InjectRepository(InternshipEntity)
    private readonly internshipRepository: Repository<InternshipEntity>,
  ) {}

  async create(data: Internship): Promise<Internship> {
    const persistenceModel = InternshipMapper.toPersistence(data);
    const newEntity = await this.internshipRepository.save(
      this.internshipRepository.create(persistenceModel),
    );
    return InternshipMapper.toDomain(newEntity);
  }

  async findAll(): Promise<Internship[]> {
    const entities = await this.internshipRepository.find();
    return entities.map((entity) => InternshipMapper.toDomain(entity));
  }

  async findByCompanyId(companyId: number): Promise<Internship[]> {
    const entities = await this.internshipRepository.find({
      where: { company: { id: companyId } },
    });
    return entities.map((entity) => InternshipMapper.toDomain(entity));
  }

  async findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<Internship[]> {
    const entities = await this.internshipRepository.find({
      skip: (paginationOptions.page - 1) * paginationOptions.limit,
      take: paginationOptions.limit,
    });

    return entities.map((entity) => InternshipMapper.toDomain(entity));
  }

  async findById(id: Internship['id']): Promise<NullableType<Internship>> {
    const entity = await this.internshipRepository.findOne({
      where: { id },
    });

    return entity ? InternshipMapper.toDomain(entity) : null;
  }

  async findByIds(ids: Internship['id'][]): Promise<Internship[]> {
    const entities = await this.internshipRepository.find({
      where: { id: In(ids) },
    });

    return entities.map((entity) => InternshipMapper.toDomain(entity));
  }

  async update(
    id: Internship['id'],
    payload: Partial<Internship>,
  ): Promise<Internship> {
    const entity = await this.internshipRepository.findOne({
      where: { id },
    });

    if (!entity) {
      throw new Error('Record not found');
    }

    const updatedEntity = await this.internshipRepository.save(
      this.internshipRepository.create(
        InternshipMapper.toPersistence({
          ...InternshipMapper.toDomain(entity),
          ...payload,
        }),
      ),
    );

    return InternshipMapper.toDomain(updatedEntity);
  }

  async remove(id: Internship['id']): Promise<void> {
    await this.internshipRepository.delete(id);
  }
}
