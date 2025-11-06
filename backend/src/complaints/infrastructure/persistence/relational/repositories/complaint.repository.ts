import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { ComplaintEntity } from '../entities/complaint.entity';
import { NullableType } from '../../../../../utils/types/nullable.type';
import { Complaint } from '../../../../domain/complaint';
import { ComplaintRepository } from '../../complaint.repository';
import { ComplaintMapper } from '../mappers/complaint.mapper';
import { IPaginationOptions } from '../../../../../utils/types/pagination-options';

@Injectable()
export class ComplaintRelationalRepository implements ComplaintRepository {
  constructor(
    @InjectRepository(ComplaintEntity)
    private readonly complaintRepository: Repository<ComplaintEntity>,
  ) {}

  async create(data: Complaint): Promise<Complaint> {
    const persistenceModel = ComplaintMapper.toPersistence(data);
    const newEntity = await this.complaintRepository.save(
      this.complaintRepository.create(persistenceModel),
    );
    return ComplaintMapper.toDomain(newEntity);
  }

  async findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<Complaint[]> {
    const entities = await this.complaintRepository.find({
      skip: (paginationOptions.page - 1) * paginationOptions.limit,
      take: paginationOptions.limit,
    });

    return entities.map((entity) => ComplaintMapper.toDomain(entity));
  }

  async findById(id: Complaint['id']): Promise<NullableType<Complaint>> {
    const entity = await this.complaintRepository.findOne({
      where: { id },
    });

    return entity ? ComplaintMapper.toDomain(entity) : null;
  }

  async findByIds(ids: Complaint['id'][]): Promise<Complaint[]> {
    const entities = await this.complaintRepository.find({
      where: { id: In(ids) },
    });

    return entities.map((entity) => ComplaintMapper.toDomain(entity));
  }

  async update(
    id: Complaint['id'],
    payload: Partial<Complaint>,
  ): Promise<Complaint> {
    const entity = await this.complaintRepository.findOne({
      where: { id },
    });

    if (!entity) {
      throw new Error('Record not found');
    }

    const updatedEntity = await this.complaintRepository.save(
      this.complaintRepository.create(
        ComplaintMapper.toPersistence({
          ...ComplaintMapper.toDomain(entity),
          ...payload,
        }),
      ),
    );

    return ComplaintMapper.toDomain(updatedEntity);
  }

  async remove(id: Complaint['id']): Promise<void> {
    await this.complaintRepository.delete(id);
  }
}
