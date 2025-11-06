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
import { ApplicationsService } from './applications.service';
import { CreateApplicationDto } from './dto/create-application.dto';
import { UpdateApplicationDto } from './dto/update-application.dto';
import {
  ApiCreatedResponse,
  ApiOkResponse,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { Application } from './domain/application';
import {
  InfinityPaginationResponse,
  InfinityPaginationResponseDto,
} from '../utils/dto/infinity-pagination-response.dto';
import { infinityPagination } from '../utils/infinity-pagination';
import { FindAllApplicationsDto } from './dto/find-all-applications.dto';
import { RoleEnum } from '../roles/roles.enum';
import { Roles } from '../roles/roles.decorator';

@ApiTags('Applications')
@Controller({
  path: 'applications',
  version: '1',
})
export class ApplicationsController {
  constructor(private readonly applicationsService: ApplicationsService) {}

  @Post()
  @Roles(RoleEnum.student)
  @ApiCreatedResponse({
    type: Application,
  })
  create(@Body() createApplicationDto: CreateApplicationDto) {
    return this.applicationsService.create(createApplicationDto);
  }

  @Get('mine')
  @Roles(RoleEnum.student)
  async findMyApplications(@Request() req) {
    return this.applicationsService.findAllByUser(req.user.id);
  }

  @Get('company/:companyId')
  async findCompanyApplications(@Param('companyId') companyId) {
    return this.applicationsService.findAllByCompany(companyId);
  }

  @Get('student/:studentId')
  async findStudentApplications(@Param('studentId') studentId) {
    return this.applicationsService.findAllByUser(studentId);
  }

  @Get()
  @ApiOkResponse({
    type: InfinityPaginationResponse(Application),
  })
  async findAll(
    @Query() query: FindAllApplicationsDto,
  ): Promise<InfinityPaginationResponseDto<Application>> {
    const page = query?.page ?? 1;
    let limit = query?.limit ?? 10;
    if (limit > 50) {
      limit = 50;
    }

    return infinityPagination(
      await this.applicationsService.findAllWithPagination({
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
    type: Application,
  })
  findById(@Param('id') id: string) {
    return this.applicationsService.findById(id);
  }

  @Patch(':id')
  @ApiParam({
    name: 'id',
    type: String,
    required: true,
  })
  @ApiOkResponse({
    type: Application,
  })
  update(
    @Param('id') id: string,
    @Body() updateApplicationDto: UpdateApplicationDto,
  ) {
    return this.applicationsService.update(id, updateApplicationDto);
  }

  @Delete(':id')
  @ApiParam({
    name: 'id',
    type: String,
    required: true,
  })
  remove(@Param('id') id: string) {
    return this.applicationsService.remove(id);
  }
}
