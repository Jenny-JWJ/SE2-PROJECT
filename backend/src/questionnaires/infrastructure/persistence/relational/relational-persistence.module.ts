import { Module } from '@nestjs/common';
import { QuestionnaireRepository } from '../questionnaire.repository';
import { QuestionnaireRelationalRepository } from './repositories/questionnaire.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { QuestionnaireEntity } from './entities/questionnaire.entity';

@Module({
  imports: [TypeOrmModule.forFeature([QuestionnaireEntity])],
  providers: [
    {
      provide: QuestionnaireRepository,
      useClass: QuestionnaireRelationalRepository,
    },
  ],
  exports: [QuestionnaireRepository],
})
export class RelationalQuestionnairePersistenceModule {}
