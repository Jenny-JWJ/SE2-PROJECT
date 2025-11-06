import { ApplicationsService } from '../applications/applications.service';
import { Application } from '../applications/domain/application';

import { HttpStatus, UnprocessableEntityException } from '@nestjs/common';

import { Injectable } from '@nestjs/common';
import { CreateInterviewDto } from './dto/create-interview.dto';
import { UpdateInterviewDto } from './dto/update-interview.dto';
import { InterviewRepository } from './infrastructure/persistence/interview.repository';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { Interview } from './domain/interview';

@Injectable()
export class InterviewsService {
  constructor(
    private readonly applicationService: ApplicationsService,

    // Dependencies here
    private readonly interviewRepository: InterviewRepository,
  ) {}

  async create(createInterviewDto: CreateInterviewDto) {
    // Do not remove comment below.
    // <creating-property />

    let application: Application | null | undefined = undefined;

    if (createInterviewDto.application) {
      const applicationObject = await this.applicationService.findById(
        createInterviewDto.application.id,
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
    } else if (createInterviewDto.application === null) {
      application = null;
    }

    return this.interviewRepository.create({
      // Do not remove comment below.
      // <creating-property-payload />
      date: createInterviewDto.date,

      description: createInterviewDto.description,

      link: createInterviewDto.link,

      title: createInterviewDto.title,

      application,

      passed: createInterviewDto.passed,

      location: createInterviewDto.location,
    });
  }

  findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }) {
    return this.interviewRepository.findAllWithPagination({
      paginationOptions: {
        page: paginationOptions.page,
        limit: paginationOptions.limit,
      },
    });
  }

  findById(id: Interview['id']) {
    return this.interviewRepository.findById(id);
  }

  findByIds(ids: Interview['id'][]) {
    return this.interviewRepository.findByIds(ids);
  }

  async update(
    id: Interview['id'],

    updateInterviewDto: UpdateInterviewDto,
  ) {
    // Do not remove comment below.
    // <updating-property />

    let application: Application | null | undefined = undefined;

    if (updateInterviewDto.application) {
      const applicationObject = await this.applicationService.findById(
        updateInterviewDto.application.id,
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
    } else if (updateInterviewDto.application === null) {
      application = null;
    }

    return this.interviewRepository.update(id, {
      // Do not remove comment below.
      // <updating-property-payload />
      date: updateInterviewDto.date,

      description: updateInterviewDto.description,

      link: updateInterviewDto.link,

      title: updateInterviewDto.title,

      application,

      passed: updateInterviewDto.passed,

      location: updateInterviewDto.location,
    });
  }

  remove(id: Interview['id']) {
    return this.interviewRepository.remove(id);
  }
}
