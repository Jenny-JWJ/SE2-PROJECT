import { UsersModule } from '../users/users.module';
import { Module } from '@nestjs/common';
import { InternshipsService } from './internships.service';
import { InternshipsController } from './internships.controller';
import { RelationalInternshipPersistenceModule } from './infrastructure/persistence/relational/relational-persistence.module';

@Module({
  imports: [
    UsersModule,

    // import modules, etc.
    RelationalInternshipPersistenceModule,
  ],
  controllers: [InternshipsController],
  providers: [InternshipsService],
  exports: [InternshipsService, RelationalInternshipPersistenceModule],
})
export class InternshipsModule {}
