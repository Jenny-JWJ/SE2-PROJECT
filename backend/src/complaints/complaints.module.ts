import { ApplicationsModule } from '../applications/applications.module';
import { Module } from '@nestjs/common';
import { ComplaintsService } from './complaints.service';
import { ComplaintsController } from './complaints.controller';
import { RelationalComplaintPersistenceModule } from './infrastructure/persistence/relational/relational-persistence.module';

@Module({
  imports: [
    ApplicationsModule,

    // import modules, etc.
    RelationalComplaintPersistenceModule,
  ],
  controllers: [ComplaintsController],
  providers: [ComplaintsService],
  exports: [ComplaintsService, RelationalComplaintPersistenceModule],
})
export class ComplaintsModule {}
