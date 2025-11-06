import { UsersService } from '../users/users.service';
import { User } from '../users/domain/user';

import { HttpStatus, UnprocessableEntityException } from '@nestjs/common';

import { Injectable } from '@nestjs/common';
import { CreateFeedbackDto } from './dto/create-feedback.dto';
import { UpdateFeedbackDto } from './dto/update-feedback.dto';
import { FeedbackRepository } from './infrastructure/persistence/feedback.repository';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { Feedback } from './domain/feedback';

@Injectable()
export class FeedbacksService {
  constructor(
    private readonly userService: UsersService,

    // Dependencies here
    private readonly feedbackRepository: FeedbackRepository,
  ) {}

  async create(createFeedbackDto: CreateFeedbackDto) {
    // Do not remove comment below.
    // <creating-property />
    let user: User | null | undefined = undefined;

    if (createFeedbackDto.user) {
      const userObject = await this.userService.findById(
        createFeedbackDto.user.id,
      );
      if (!userObject) {
        throw new UnprocessableEntityException({
          status: HttpStatus.UNPROCESSABLE_ENTITY,
          errors: {
            user: 'notExists',
          },
        });
      }
      user = userObject;
    } else if (createFeedbackDto.user === null) {
      user = null;
    }

    return this.feedbackRepository.create({
      // Do not remove comment below.
      // <creating-property-payload />
      user,

      rating: createFeedbackDto.rating,

      description: createFeedbackDto.description,

      title: createFeedbackDto.title,
    });
  }

  findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }) {
    return this.feedbackRepository.findAllWithPagination({
      paginationOptions: {
        page: paginationOptions.page,
        limit: paginationOptions.limit,
      },
    });
  }

  findById(id: Feedback['id']) {
    return this.feedbackRepository.findById(id);
  }

  findByIds(ids: Feedback['id'][]) {
    return this.feedbackRepository.findByIds(ids);
  }

  async update(
    id: Feedback['id'],

    updateFeedbackDto: UpdateFeedbackDto,
  ) {
    // Do not remove comment below.
    // <updating-property />
    let user: User | null | undefined = undefined;

    if (updateFeedbackDto.user) {
      const userObject = await this.userService.findById(
        updateFeedbackDto.user.id,
      );
      if (!userObject) {
        throw new UnprocessableEntityException({
          status: HttpStatus.UNPROCESSABLE_ENTITY,
          errors: {
            user: 'notExists',
          },
        });
      }
      user = userObject;
    } else if (updateFeedbackDto.user === null) {
      user = null;
    }

    return this.feedbackRepository.update(id, {
      // Do not remove comment below.
      // <updating-property-payload />
      user,

      rating: updateFeedbackDto.rating,

      description: updateFeedbackDto.description,

      title: updateFeedbackDto.title,
    });
  }

  remove(id: Feedback['id']) {
    return this.feedbackRepository.remove(id);
  }
}
