import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClinicalRecordsService } from './clinical-records.services';
import { ClinicalRecordsController } from './clinical-records.controller';
import { ClinicalRecord } from './entities/clinical-records.entity';
import { PatientsModule } from '../patients/patients.module';
import { TumorTypesModule } from '../tumor-types/tumor-types.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([ClinicalRecord]),
    PatientsModule,
    TumorTypesModule,
  ],
  controllers: [ClinicalRecordsController],
  providers: [ClinicalRecordsService],
  exports: [ClinicalRecordsService],
})
export class ClinicalRecordsModule {}