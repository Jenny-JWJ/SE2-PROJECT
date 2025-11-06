import { UsersModule } from '../users/users.module';
import { InternshipsModule } from '../internships/internships.module';
import { Module } from '@nestjs/common';
import { ApplicationsService } from './applications.service';
import { ApplicationsController } from './applications.controller';
import { RelationalApplicationPersistenceModule } from './infrastructure/persistence/relational/relational-persistence.module';

@Module({
  imports: [
    UsersModule,

    InternshipsModule,

    // import modules, etc.
    RelationalApplicationPersistenceModule,
  ],
  controllers: [ApplicationsController],
  providers: [ApplicationsService],
  exports: [ApplicationsService, RelationalApplicationPersistenceModule],
})
export class ApplicationsModule {}
