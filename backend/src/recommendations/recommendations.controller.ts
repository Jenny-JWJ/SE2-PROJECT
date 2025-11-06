import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { RecommendationsService } from './recommendations.service';
import { CreateRecommendationDto } from './dto/create-recommendation.dto';
import { UpdateRecommendationDto } from './dto/update-recommendation.dto';
import {
  ApiCreatedResponse,
  ApiOkResponse,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { Recommendation } from './domain/recommendation';
import {
  InfinityPaginationResponse,
  InfinityPaginationResponseDto,
} from '../utils/dto/infinity-pagination-response.dto';
import { infinityPagination } from '../utils/infinity-pagination';
import { FindAllRecommendationsDto } from './dto/find-all-recommendations.dto';
import { Internship } from '../internships/domain/internship';

@ApiTags('Recommendations')
@Controller({
  path: 'recommendations',
  version: '1',
})
export class RecommendationsController {
  constructor(
    private readonly recommendationsService: RecommendationsService,
  ) {}

  @Post()
  @ApiCreatedResponse({
    type: Recommendation,
  })
  create(@Body() createRecommendationDto: CreateRecommendationDto) {
    return this.recommendationsService.create(createRecommendationDto);
  }

  @Get('generate/:userId')
  @ApiParam({
    name: 'userId',
    type: String,
    required: true,
  })
  @ApiOkResponse({
    type: [Internship],
  })
  generateRecommendations(@Param('userId') userId: string) {
    return this.recommendationsService.generateRecommendations(userId);
  }

  @Get('generate-optional/:userId')
  @ApiParam({
    name: 'userId',
    type: String,
    required: true,
  })
  @ApiOkResponse({
    type: [Internship],
  })
  generateRecommendationsOptional(@Param('userId') userId: string) {
    return this.recommendationsService.generateRecommendationsOptional(userId);
  }

  @Get()
  @ApiOkResponse({
    type: InfinityPaginationResponse(Recommendation),
  })
  async findAll(
    @Query() query: FindAllRecommendationsDto,
  ): Promise<InfinityPaginationResponseDto<Recommendation>> {
    const page = query?.page ?? 1;
    let limit = query?.limit ?? 10;
    if (limit > 50) {
      limit = 50;
    }

    return infinityPagination(
      await this.recommendationsService.findAllWithPagination({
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
    type: Recommendation,
  })
  findById(@Param('id') id: string) {
    return this.recommendationsService.findById(id);
  }

  @Patch(':id')
  @ApiParam({
    name: 'id',
    type: String,
    required: true,
  })
  @ApiOkResponse({
    type: Recommendation,
  })
  update(
    @Param('id') id: string,
    @Body() updateRecommendationDto: UpdateRecommendationDto,
  ) {
    return this.recommendationsService.update(id, updateRecommendationDto);
  }

  @Delete(':id')
  @ApiParam({
    name: 'id',
    type: String,
    required: true,
  })
  remove(@Param('id') id: string) {
    return this.recommendationsService.remove(id);
  }
}
