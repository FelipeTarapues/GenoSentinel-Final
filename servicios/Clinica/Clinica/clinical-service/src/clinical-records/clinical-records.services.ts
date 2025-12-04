import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { ClinicalRecord } from './entities/clinical-records.entity';
import { ClinicalRecordInDto } from './dto/clinical-record-in.dto';
import { ClinicalRecordOutDto } from './dto/clinical-record-out.dto';
import { PatientsService } from '../patients/patients.service';
import { TumorTypesService } from '../tumor-types/tumor-types.service';

@Injectable()
export class ClinicalRecordsService {
  constructor(
    @InjectRepository(ClinicalRecord)
    private readonly clinicalRecordRepository: Repository<ClinicalRecord>,
    private readonly patientsService: PatientsService,
    private readonly tumorTypesService: TumorTypesService,
  ) {}

  async create(
    clinicalRecordInDto: ClinicalRecordInDto,
  ): Promise<ClinicalRecordOutDto> {
    // Validar que el paciente existe
    try {
      await this.patientsService.findOne(clinicalRecordInDto.patientId);
    } catch (error) {
      throw new BadRequestException(
        `Paciente con ID ${clinicalRecordInDto.patientId} no encontrado`,
      );
    }

    // Validar que el tipo de tumor existe
    try {
      await this.tumorTypesService.findOne(clinicalRecordInDto.tumorTypeId);
    } catch (error) {
      throw new BadRequestException(
        `Tipo de tumor con ID ${clinicalRecordInDto.tumorTypeId} no encontrado`,
      );
    }

    const id = uuidv4();

    const clinicalRecord = this.clinicalRecordRepository.create({
      id,
      ...clinicalRecordInDto,
    });

    try {
      const savedRecord =
        await this.clinicalRecordRepository.save(clinicalRecord);

      // Cargar relaciones para el DTO de salida
      const recordWithRelations = await this.clinicalRecordRepository.findOne({
        where: { id: savedRecord.id },
        relations: ['patient', 'tumorType'],
      });

      return ClinicalRecordOutDto.fromEntity(recordWithRelations);
    } catch (error) {
      throw new ConflictException('Error al crear la historia clínica');
    }
  }

  async findAll(): Promise<ClinicalRecordOutDto[]> {
    const records = await this.clinicalRecordRepository.find({
      relations: ['patient', 'tumorType'],
      order: {
        diagnosisDate: 'DESC',
      },
    });

    return records.map((record) => ClinicalRecordOutDto.fromEntity(record));
  }

  async findByPatient(patientId: string): Promise<ClinicalRecordOutDto[]> {
    const records = await this.clinicalRecordRepository.find({
      where: { patientId },
      relations: ['patient', 'tumorType'],
      order: {
        diagnosisDate: 'DESC',
      },
    });

    return records.map((record) => ClinicalRecordOutDto.fromEntity(record));
  }

  async findOne(id: string): Promise<ClinicalRecordOutDto> {
    const record = await this.clinicalRecordRepository.findOne({
      where: { id },
      relations: ['patient', 'tumorType'],
    });

    if (!record) {
      throw new NotFoundException(
        `Historia clínica con ID ${id} no encontrada`,
      );
    }

    return ClinicalRecordOutDto.fromEntity(record);
  }

  async update(
    id: string,
    clinicalRecordInDto: ClinicalRecordInDto,
  ): Promise<ClinicalRecordOutDto> {
    const record = await this.clinicalRecordRepository.findOne({
      where: { id },
    });

    if (!record) {
      throw new NotFoundException(
        `Historia clínica con ID ${id} no encontrada`,
      );
    }

    // Si se cambia el paciente, validar que existe
    if (
      clinicalRecordInDto.patientId &&
      clinicalRecordInDto.patientId !== record.patientId
    ) {
      try {
        await this.patientsService.findOne(clinicalRecordInDto.patientId);
      } catch (error) {
        throw new BadRequestException(
          `Paciente con ID ${clinicalRecordInDto.patientId} no encontrado`,
        );
      }
    }

    // Si se cambia el tipo de tumor, validar que existe
    if (
      clinicalRecordInDto.tumorTypeId &&
      clinicalRecordInDto.tumorTypeId !== record.tumorTypeId
    ) {
      try {
        await this.tumorTypesService.findOne(clinicalRecordInDto.tumorTypeId);
      } catch (error) {
        throw new BadRequestException(
          `Tipo de tumor con ID ${clinicalRecordInDto.tumorTypeId} no encontrado`,
        );
      }
    }

    Object.assign(record, clinicalRecordInDto);

    const updatedRecord = await this.clinicalRecordRepository.save(record);

    // Cargar relaciones para el DTO de salida
    const recordWithRelations = await this.clinicalRecordRepository.findOne({
      where: { id: updatedRecord.id },
      relations: ['patient', 'tumorType'],
    });

    return ClinicalRecordOutDto.fromEntity(recordWithRelations);
  }

  async remove(id: string): Promise<{ message: string }> {
    const record = await this.clinicalRecordRepository.findOne({
      where: { id },
      relations: ['patient'],
    });

    if (!record) {
      throw new NotFoundException(
        `Historia clínica con ID ${id} no encontrada`,
      );
    }

    await this.clinicalRecordRepository.remove(record);

    return {
      message: `Historia clínica eliminada exitosamente`,
    };
  }
}