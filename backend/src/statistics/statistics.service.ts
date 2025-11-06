import { Injectable } from '@nestjs/common';
import { CreateStatisticDto } from './dto/create-statistic.dto';
import { UpdateStatisticDto } from './dto/update-statistic.dto';
import { StatisticRepository } from './infrastructure/persistence/statistic.repository';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { Statistic } from './domain/statistic';
import { UsersService } from '../users/users.service';
import { InternshipsService } from '../internships/internships.service';
import { ApplicationsService } from '../applications/applications.service';
import { ComplaintsService } from '../complaints/complaints.service';
import { FeedbacksService } from '../feedbacks/feedbacks.service';

@Injectable()
export class StatisticsService {
  constructor(
    private readonly statisticRepository: StatisticRepository,
    private readonly usersService: UsersService,
    private readonly internshipsService: InternshipsService,
    private readonly applicationsService: ApplicationsService,
    private readonly complaintsService: ComplaintsService,
    private readonly feedbacksService: FeedbacksService,
  ) {}

  async create(createStatisticDto: CreateStatisticDto) {
    return this.statisticRepository.create(createStatisticDto);
  }

  findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }) {
    return this.statisticRepository.findAllWithPagination({
      paginationOptions: {
        page: paginationOptions.page,
        limit: paginationOptions.limit,
      },
    });
  }

  findById(id: Statistic['id']) {
    return this.statisticRepository.findById(id);
  }

  findByIds(ids: Statistic['id'][]) {
    return this.statisticRepository.findByIds(ids);
  }

  async update(id: Statistic['id'], updateStatisticDto: UpdateStatisticDto) {
    return this.statisticRepository.update(id, updateStatisticDto);
  }

  remove(id: Statistic['id']) {
    return this.statisticRepository.remove(id);
  }

  async getStatistics() {
    const [users, internships, applications, complaints, feedbacks] =
      await Promise.all([
        this.usersService.findManyWithPagination({
          paginationOptions: { page: 1, limit: 1000 },
        }),
        this.internshipsService.findAllWithPagination({
          paginationOptions: { page: 1, limit: 1000 },
        }),
        this.applicationsService.findAllWithPagination({
          paginationOptions: { page: 1, limit: 1000 },
        }),
        this.complaintsService.findAllWithPagination({
          paginationOptions: { page: 1, limit: 1000 },
        }),
        this.feedbacksService.findAllWithPagination({
          paginationOptions: { page: 1, limit: 1000 },
        }),
      ]);

    return `
      <html>
        <head>
          <title>Statistics Dashboard</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              margin: 0;
              padding: 20px;
              background-color: #f4f4f4;
            }
            h1 {
              text-align: center;
              color: #333;
            }
            ul {
              list-style-type: none;
              padding: 0;
            }
            li {
              background: #fff;
              margin: 10px 0;
              padding: 20px;
              border-radius: 5px;
              box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
            }
            .feedback {
              margin-top: 20px;
            }
            .feedback h2 {
              margin: 0 0 10px;
              font-size: 18px;
              color: #555;
            }
            .feedback p {
              margin: 5px 0;
              color: #666;
            }
            .feedback .title {
              font-weight: bold;
              color: #333;
            }
          </style>
        </head>
        <body>
          <h1>Statistics Dashboard</h1>
          <ul>
            <li>Number of Users: ${users.length}</li>
            <li>Number of Internships: ${internships.length}</li>
            <li>Number of Applications: ${applications.length}</li>
            <li>Number of Complaints: ${complaints.length}</li>
          </ul>
          <div class="feedback">
            <h2>All Feedbacks</h2>
            ${feedbacks
              .map(
                (feedback) => `
              <div>
                <h3>${feedback.user?.fullName}</h3>
                <p class="title">${feedback.title}</p>
                <p>Rating: ${feedback.rating}</p>
                <p>Description: ${feedback.description}</p>
                <p>ID: ${feedback.id}</p>
                <p>Created At: ${new Date(feedback.createdAt).toLocaleString()}</p>
              </div>
            `,
              )
              .join('')}
          </div>
        </body>
      </html>
    `;
  }
}
