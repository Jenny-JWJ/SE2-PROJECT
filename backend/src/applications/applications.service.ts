import { UsersService } from '../users/users.service';
import { User } from '../users/domain/user';

import { InternshipsService } from '../internships/internships.service';
import { Internship } from '../internships/domain/internship';

import { HttpStatus, UnprocessableEntityException } from '@nestjs/common';

import { Injectable } from '@nestjs/common';
import { CreateApplicationDto } from './dto/create-application.dto';
import { UpdateApplicationDto } from './dto/update-application.dto';
import { ApplicationRepository } from './infrastructure/persistence/application.repository';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { Application } from './domain/application';

@Injectable()
export class ApplicationsService {
  constructor(
    private readonly userService: UsersService,

    private readonly internshipService: InternshipsService,

    // Dependencies here
    private readonly applicationRepository: ApplicationRepository,
  ) {}

  async create(createApplicationDto: CreateApplicationDto) {
    // Do not remove comment below.
    // <creating-property />

    let student: User | null | undefined = undefined;

    if (createApplicationDto.student) {
      const studentObject = await this.userService.findById(
        createApplicationDto.student.id,
      );
      if (!studentObject) {
        throw new UnprocessableEntityException({
          status: HttpStatus.UNPROCESSABLE_ENTITY,
          errors: {
            student: 'notExists',
          },
        });
      }
      student = studentObject;
    } else if (createApplicationDto.student === null) {
      student = null;
    }

    let internship: Internship | null | undefined = undefined;

    if (createApplicationDto.internship) {
      const internshipObject = await this.internshipService.findById(
        createApplicationDto.internship.id,
      );
      if (!internshipObject) {
        throw new UnprocessableEntityException({
          status: HttpStatus.UNPROCESSABLE_ENTITY,
          errors: {
            internship: 'notExists',
          },
        });
      }
      internship = internshipObject;
    } else if (createApplicationDto.internship === null) {
      internship = null;
    }

    return this.applicationRepository.create({
      // Do not remove comment below.
      // <creating-property-payload />
      status: createApplicationDto.status,

      student,

      internship,

      motivationText: createApplicationDto.motivationText,
    });
  }

  async findAllByCompany(companyId: number): Promise<Application[]> {
    return this.applicationRepository.findAllByCompany(companyId);
  }

  findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }) {
    return this.applicationRepository.findAllWithPagination({
      paginationOptions: {
        page: paginationOptions.page,
        limit: paginationOptions.limit,
      },
    });
  }

  findById(id: Application['id']) {
    return this.applicationRepository.findById(id);
  }

  findByIds(ids: Application['id'][]) {
    return this.applicationRepository.findByIds(ids);
  }

  findAllByUser(userId: number): Promise<Application[]> {
    return this.applicationRepository.findAllByUser(userId);
  }

  async update(
    id: Application['id'],

    updateApplicationDto: UpdateApplicationDto,
  ) {
    // Do not remove comment below.
    // <updating-property />

    let student: User | null | undefined = undefined;

    if (updateApplicationDto.student) {
      const studentObject = await this.userService.findById(
        updateApplicationDto.student.id,
      );
      if (!studentObject) {
        throw new UnprocessableEntityException({
          status: HttpStatus.UNPROCESSABLE_ENTITY,
          errors: {
            student: 'notExists',
          },
        });
      }
      student = studentObject;
    } else if (updateApplicationDto.student === null) {
      student = null;
    }

    let internship: Internship | null | undefined = undefined;

    if (updateApplicationDto.internship) {
      const internshipObject = await this.internshipService.findById(
        updateApplicationDto.internship.id,
      );
      if (!internshipObject) {
        throw new UnprocessableEntityException({
          status: HttpStatus.UNPROCESSABLE_ENTITY,
          errors: {
            internship: 'notExists',
          },
        });
      }
      internship = internshipObject;
    } else if (updateApplicationDto.internship === null) {
      internship = null;
    }

    return this.applicationRepository.update(id, {
      // Do not remove comment below.
      // <updating-property-payload />
      status: updateApplicationDto.status,

      student,

      internship,

      motivationText: updateApplicationDto.motivationText,
    });
  }

  remove(id: Application['id']) {
    return this.applicationRepository.remove(id);
  }
}
