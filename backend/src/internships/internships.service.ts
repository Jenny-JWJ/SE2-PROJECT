import {
  Injectable,
  UnprocessableEntityException,
  HttpStatus,
} from '@nestjs/common';
import { CreateInternshipDto } from './dto/create-internship.dto';
import { UpdateInternshipDto } from './dto/update-internship.dto';
import { InternshipRepository } from './infrastructure/persistence/internship.repository';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { Internship } from './domain/internship';
import { UsersService } from '../users/users.service';
import { User } from '../users/domain/user';

@Injectable()
export class InternshipsService {
  constructor(
    private readonly userService: UsersService,
    private readonly internshipRepository: InternshipRepository,
  ) {}

  async create(createInternshipDto: CreateInternshipDto) {
    const companyObject = await this.userService.findById(
      createInternshipDto.company.id,
    );
    if (!companyObject) {
      throw new UnprocessableEntityException({
        status: HttpStatus.UNPROCESSABLE_ENTITY,
        errors: {
          company: 'notExists',
        },
      });
    }
    const company = companyObject;

    return this.internshipRepository.create({
      company,
      optionalSkills: createInternshipDto.optionalSkills,
      requiredSkills: createInternshipDto.requiredSkills,
      endDate: createInternshipDto.endDate,
      startDate: createInternshipDto.startDate,
      duration: createInternshipDto.duration,
      salary: createInternshipDto.salary,
      type: createInternshipDto.type,
      description: createInternshipDto.description,
      title: createInternshipDto.title,
    });
  }

  async findByCompanyId(companyId: number): Promise<Internship[]> {
    return this.internshipRepository.findByCompanyId(companyId);
  }

  findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }) {
    return this.internshipRepository.findAllWithPagination({
      paginationOptions: {
        page: paginationOptions.page,
        limit: paginationOptions.limit,
      },
    });
  }

  findAll(): Promise<Internship[]> {
    return this.internshipRepository.findAll();
  }

  findById(id: Internship['id']) {
    return this.internshipRepository.findById(id);
  }

  findByIds(ids: Internship['id'][]) {
    return this.internshipRepository.findByIds(ids);
  }

  async update(id: Internship['id'], updateInternshipDto: UpdateInternshipDto) {
    let company: User | undefined = undefined;

    if (updateInternshipDto.company) {
      const companyObject = await this.userService.findById(
        updateInternshipDto.company.id,
      );
      if (!companyObject) {
        throw new UnprocessableEntityException({
          status: HttpStatus.UNPROCESSABLE_ENTITY,
          errors: {
            company: 'notExists',
          },
        });
      }
      company = companyObject;
    }

    return this.internshipRepository.update(id, {
      company,
      optionalSkills: updateInternshipDto.optionalSkills,
      requiredSkills: updateInternshipDto.requiredSkills,
      endDate: updateInternshipDto.endDate,
      startDate: updateInternshipDto.startDate,
      duration: updateInternshipDto.duration,
      salary: updateInternshipDto.salary,
      type: updateInternshipDto.type,
      description: updateInternshipDto.description,
      title: updateInternshipDto.title,
    });
  }

  remove(id: Internship['id']) {
    return this.internshipRepository.remove(id);
  }
}
