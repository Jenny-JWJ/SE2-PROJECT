import { ApplicationsModule } from '../applications/applications.module';
import { Module } from '@nestjs/common';
import { QuestionnairesService } from './questionnaires.service';
import { QuestionnairesController } from './questionnaires.controller';
import { RelationalQuestionnairePersistenceModule } from './infrastructure/persistence/relational/relational-persistence.module';

@Module({
  imports: [
    ApplicationsModule,

    // import modules, etc.
    RelationalQuestionnairePersistenceModule,
  ],
  controllers: [QuestionnairesController],
  providers: [QuestionnairesService],
  exports: [QuestionnairesService, RelationalQuestionnairePersistenceModule],
})
export class QuestionnairesModule {}
