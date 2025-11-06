import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  Request,
} from '@nestjs/common';
import { InternshipsService } from './internships.service';
import { CreateInternshipDto } from './dto/create-internship.dto';
import { UpdateInternshipDto } from './dto/update-internship.dto';
import {
  ApiCreatedResponse,
  ApiOkResponse,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { Internship } from './domain/internship';
import { Roles } from '../roles/roles.decorator';
import { RoleEnum } from '../roles/roles.enum';
import { UsersService } from '../users/users.service';
import {
  InfinityPaginationResponse,
  InfinityPaginationResponseDto,
} from '../utils/dto/infinity-pagination-response.dto';
import { infinityPagination } from '../utils/infinity-pagination';
import { FindAllInternshipsDto } from './dto/find-all-internships.dto';

@ApiTags('Internships')
@Controller({
  path: 'internships',
  version: '1',
})
export class InternshipsController {
  constructor(
    private readonly internshipsService: InternshipsService,
    private readonly usersService: UsersService, // Add UsersService here
  ) {}

  @Post()
  @Roles(RoleEnum.company)
  @ApiCreatedResponse({
    type: Internship,
  })
  async create(
    @Request() req,
    @Body() createInternshipDto: CreateInternshipDto,
  ) {
    return this.internshipsService.create(createInternshipDto);
  }

  @Get()
  @ApiOkResponse({
    type: InfinityPaginationResponse(Internship),
  })
  async findAll(
    @Query() query: FindAllInternshipsDto,
  ): Promise<InfinityPaginationResponseDto<Internship>> {
    const page = query?.page ?? 1;
    let limit = query?.limit ?? 10;
    if (limit > 50) {
      limit = 50;
    }

    return infinityPagination(
      await this.internshipsService.findAllWithPagination({
        paginationOptions: {
          page,
          limit,
        },
      }),
      { page, limit },
    );
  }

  @Get(':id')
  @ApiParam({
    name: 'id',
    type: String,
    required: true,
  })
  @ApiOkResponse({
    type: Internship,
  })
  findById(@Param('id') id: string) {
    return this.internshipsService.findById(id);
  }

  @Get('company/:companyId')
  @ApiParam({
    name: 'companyId',
    type: String,
    required: true,
  })
  @ApiOkResponse({
    type: [Internship],
  })
  findByCompanyId(@Param('companyId') companyId: number) {
    return this.internshipsService.findByCompanyId(companyId);
  }

  @Patch(':id')
  @ApiParam({
    name: 'id',
    type: String,
    required: true,
  })
  @ApiOkResponse({
    type: Internship,
  })
  update(
    @Param('id') id: string,
    @Body() updateInternshipDto: UpdateInternshipDto,
  ) {
    return this.internshipsService.update(id, updateInternshipDto);
  }

  @Delete(':id')
  @ApiParam({
    name: 'id',
    type: String,
    required: true,
  })
  remove(@Param('id') id: string) {
    return this.internshipsService.remove(id);
  }
}
