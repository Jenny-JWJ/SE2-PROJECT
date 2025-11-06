import { ApplicationsService } from '../applications/applications.service';
import { Application } from '../applications/domain/application';

import { HttpStatus, UnprocessableEntityException } from '@nestjs/common';

import { Injectable } from '@nestjs/common';
import { CreateComplaintDto } from './dto/create-complaint.dto';
import { UpdateComplaintDto } from './dto/update-complaint.dto';
import { ComplaintRepository } from './infrastructure/persistence/complaint.repository';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { Complaint } from './domain/complaint';

@Injectable()
export class ComplaintsService {
  constructor(
    private readonly applicationService: ApplicationsService,

    // Dependencies here
    private readonly complaintRepository: ComplaintRepository,
  ) {}

  async create(createComplaintDto: CreateComplaintDto) {
    // Do not remove comment below.
    // <creating-property />

    let application: Application | null | undefined = undefined;

    if (createComplaintDto.application) {
      const applicationObject = await this.applicationService.findById(
        createComplaintDto.application.id,
      );
      if (!applicationObject) {
        throw new UnprocessableEntityException({
          status: HttpStatus.UNPROCESSABLE_ENTITY,
          errors: {
            application: 'notExists',
          },
        });
      }
      application = applicationObject;
    } else if (createComplaintDto.application === null) {
      application = null;
    }

    return this.complaintRepository.create({
      // Do not remove comment below.
      // <creating-property-payload />
      title: createComplaintDto.title,

      application,

      description: createComplaintDto.description,
    });
  }

  findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }) {
    return this.complaintRepository.findAllWithPagination({
      paginationOptions: {
        page: paginationOptions.page,
        limit: paginationOptions.limit,
      },
    });
  }

  findById(id: Complaint['id']) {
    return this.complaintRepository.findById(id);
  }

  findByIds(ids: Complaint['id'][]) {
    return this.complaintRepository.findByIds(ids);
  }

  async update(
    id: Complaint['id'],

    updateComplaintDto: UpdateComplaintDto,
  ) {
    // Do not remove comment below.
    // <updating-property />

    let application: Application | null | undefined = undefined;

    if (updateComplaintDto.application) {
      const applicationObject = await this.applicationService.findById(
        updateComplaintDto.application.id,
      );
      if (!applicationObject) {
        throw new UnprocessableEntityException({
          status: HttpStatus.UNPROCESSABLE_ENTITY,
          errors: {
            application: 'notExists',
          },
        });
      }
      application = applicationObject;
    } else if (updateComplaintDto.application === null) {
      application = null;
    }

    return this.complaintRepository.update(id, {
      // Do not remove comment below.
      // <updating-property-payload />
      title: updateComplaintDto.title,

      application,

      description: updateComplaintDto.description,
    });
  }

  remove(id: Complaint['id']) {
    return this.complaintRepository.remove(id);
  }
}
