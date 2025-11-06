import { Injectable, UnprocessableEntityException } from '@nestjs/common';
import { CreateRecommendationDto } from './dto/create-recommendation.dto';
import { UpdateRecommendationDto } from './dto/update-recommendation.dto';
import { RecommendationRepository } from './infrastructure/persistence/recommendation.repository';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { Recommendation } from './domain/recommendation';
import { Internship } from '../internships/domain/internship';
import { UsersService } from '../users/users.service';
import { InternshipsService } from '../internships/internships.service';

@Injectable()
export class RecommendationsService {
  constructor(
    // Dependencies here
    private readonly recommendationRepository: RecommendationRepository,
    private readonly usersService: UsersService,
    private readonly internshipsService: InternshipsService,
  ) {}

  async create(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    createRecommendationDto: CreateRecommendationDto,
  ) {
    // Do not remove comment below.
    // <creating-property />

    return this.recommendationRepository.create({
      // Do not remove comment below.
      // <creating-property-payload />
    });
  }

  async generateRecommendations(userId: string): Promise<Internship[]> {
    const user = await this.usersService.findById(userId);
    if (!user) {
      throw new UnprocessableEntityException('User not found');
    }

    const internships = await this.internshipsService.findAll();
    const userAttributes = user.attributes
      ?.split(',')
      .map((attr) => attr.trim().toLowerCase());

    const recommendations = internships
      .map((internship) => {
        const requiredSkills = internship.requiredSkills
          .split(',')
          .map((skill) => skill.trim().toLowerCase());
        const matchCount = requiredSkills.filter((skill) =>
          userAttributes?.includes(skill),
        ).length;
        const matchPercentage = (matchCount / requiredSkills.length) * 100;

        return {
          ...internship,
          matchPercentage,
        };
      })
      .filter((internship) => internship.matchPercentage >= 40)
      .sort((a, b) => b.matchPercentage - a.matchPercentage);

    return recommendations;
  }

  async generateRecommendationsOptional(userId: string): Promise<Internship[]> {
    const user = await this.usersService.findById(userId);
    if (!user) {
      throw new UnprocessableEntityException('User not found');
    }

    const internships = await this.internshipsService.findAll();
    const userAttributes = user.attributes
      ?.split(',')
      .map((attr) => attr.trim().toLowerCase());

    const recommendations = internships
      .map((internship) => {
        const optionalSkills = (internship.optionalSkills ?? '')
          .split(',')
          .map((skill) => skill.trim().toLowerCase());
        const matchCount = optionalSkills.filter((skill) =>
          userAttributes?.includes(skill),
        ).length;
        const matchPercentage = (matchCount / optionalSkills.length) * 100;

        return {
          ...internship,
          matchPercentage,
        };
      })
      .filter((internship) => internship.matchPercentage >= 40)
      .sort((a, b) => b.matchPercentage - a.matchPercentage);

    return recommendations;
  }

  findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }) {
    return this.recommendationRepository.findAllWithPagination({
      paginationOptions: {
        page: paginationOptions.page,
        limit: paginationOptions.limit,
      },
    });
  }

  findById(id: Recommendation['id']) {
    return this.recommendationRepository.findById(id);
  }

  findByIds(ids: Recommendation['id'][]) {
    return this.recommendationRepository.findByIds(ids);
  }

  async update(
    id: Recommendation['id'],
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    updateRecommendationDto: UpdateRecommendationDto,
  ) {
    // Do not remove comment below.
    // <updating-property />

    return this.recommendationRepository.update(id, {
      // Do not remove comment below.
      // <updating-property-payload />
    });
  }

  remove(id: Recommendation['id']) {
    return this.recommendationRepository.remove(id);
  }
}
