import { ApplicationsService } from '../applications/applications.service';
import { Application } from '../applications/domain/application';

import { HttpStatus, UnprocessableEntityException } from '@nestjs/common';

import { Injectable } from '@nestjs/common';
import { CreateQuestionnaireDto } from './dto/create-questionnaire.dto';
import { UpdateQuestionnaireDto } from './dto/update-questionnaire.dto';
import { QuestionnaireRepository } from './infrastructure/persistence/questionnaire.repository';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { Questionnaire } from './domain/questionnaire';

@Injectable()
export class QuestionnairesService {
  constructor(
    private readonly applicationService: ApplicationsService,

    // Dependencies here
    private readonly questionnaireRepository: QuestionnaireRepository,
  ) {}

  async create(createQuestionnaireDto: CreateQuestionnaireDto) {
    // Do not remove comment below.
    // <creating-property />

    let application: Application | null | undefined = undefined;

    if (createQuestionnaireDto.application) {
      const applicationObject = await this.applicationService.findById(
        createQuestionnaireDto.application.id,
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
    } else if (createQuestionnaireDto.application === null) {
      application = null;
    }

    return this.questionnaireRepository.create({
      // Do not remove comment below.
      // <creating-property-payload />
      date: createQuestionnaireDto.date,

      description: createQuestionnaireDto.description,

      application,

      passed: createQuestionnaireDto.passed,

      link: createQuestionnaireDto.link,

      name: createQuestionnaireDto.name,
    });
  }

  findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }) {
    return this.questionnaireRepository.findAllWithPagination({
      paginationOptions: {
        page: paginationOptions.page,
        limit: paginationOptions.limit,
      },
    });
  }

  findById(id: Questionnaire['id']) {
    return this.questionnaireRepository.findById(id);
  }

  findByIds(ids: Questionnaire['id'][]) {
    return this.questionnaireRepository.findByIds(ids);
  }

  async update(
    id: Questionnaire['id'],

    updateQuestionnaireDto: UpdateQuestionnaireDto,
  ) {
    // Do not remove comment below.
    // <updating-property />

    let application: Application | null | undefined = undefined;

    if (updateQuestionnaireDto.application) {
      const applicationObject = await this.applicationService.findById(
        updateQuestionnaireDto.application.id,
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
    } else if (updateQuestionnaireDto.application === null) {
      application = null;
    }

    return this.questionnaireRepository.update(id, {
      // Do not remove comment below.
      // <updating-property-payload />
      date: updateQuestionnaireDto.date,

      description: updateQuestionnaireDto.description,

      application,

      passed: updateQuestionnaireDto.passed,

      link: updateQuestionnaireDto.link,

      name: updateQuestionnaireDto.name,
    });
  }

  remove(id: Questionnaire['id']) {
    return this.questionnaireRepository.remove(id);
  }
}
