import { Module } from '@nestjs/common';
import { ComplaintRepository } from '../complaint.repository';
import { ComplaintRelationalRepository } from './repositories/complaint.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ComplaintEntity } from './entities/complaint.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ComplaintEntity])],
  providers: [
    {
      provide: ComplaintRepository,
      useClass: ComplaintRelationalRepository,
    },
  ],
  exports: [ComplaintRepository],
})
export class RelationalComplaintPersistenceModule {}
