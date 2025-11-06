import { Module } from '@nestjs/common';
import { ApplicationRepository } from '../application.repository';
import { ApplicationRelationalRepository } from './repositories/application.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ApplicationEntity } from './entities/application.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ApplicationEntity])],
  providers: [
    {
      provide: ApplicationRepository,
      useClass: ApplicationRelationalRepository,
    },
  ],
  exports: [ApplicationRepository],
})
export class RelationalApplicationPersistenceModule {}
