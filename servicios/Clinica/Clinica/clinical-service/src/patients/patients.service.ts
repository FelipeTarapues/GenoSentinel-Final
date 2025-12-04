import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { Patient } from './entities/patient.entity';
import { PatientInDto } from './dto/patient-in.dto';
import { PatientOutDto } from './dto/patient-out.dto';

@Injectable()
export class PatientsService {
  constructor(
    @InjectRepository(Patient)
    private readonly patientRepository: Repository<Patient>,
  ) {}

  async create(patientInDto: PatientInDto): Promise<PatientOutDto> {
    const id = uuidv4();
    const patient = this.patientRepository.create({
      id,
      ...patientInDto,
    });

    try {
      const savedPatient = await this.patientRepository.save(patient);
      return PatientOutDto.fromEntity(savedPatient);
    } catch (error) {
      throw new ConflictException('Error al crear el paciente');
    }
  }

  async findAll(): Promise<PatientOutDto[]> {
    const patients = await this.patientRepository.find({
      order: {
        lastName: 'ASC',
        firstName: 'ASC',
      },
    });

    return patients.map((patient) => PatientOutDto.fromEntity(patient));
  }

  async findByStatus(status: string): Promise<PatientOutDto[]> {
    const patients = await this.patientRepository.find({
      where: { status },
      order: {
        lastName: 'ASC',
        firstName: 'ASC',
      },
    });

    return patients.map((patient) => PatientOutDto.fromEntity(patient));
  }

  async findOne(id: string): Promise<PatientOutDto> {
    const patient = await this.patientRepository.findOne({
      where: { id },
    });

    if (!patient) {
      throw new NotFoundException(`Paciente con ID ${id} no encontrado`);
    }

    return PatientOutDto.fromEntity(patient);
  }

  async update(
    id: string,
    patientInDto: PatientInDto,
  ): Promise<PatientOutDto> {
    const patient = await this.patientRepository.findOne({ where: { id } });

    if (!patient) {
      throw new NotFoundException(`Paciente con ID ${id} no encontrado`);
    }

    Object.assign(patient, patientInDto);

    const updatedPatient = await this.patientRepository.save(patient);
    return PatientOutDto.fromEntity(updatedPatient);
  }

  async remove(id: string): Promise<{ message: string }> {
    const patient = await this.patientRepository.findOne({ where: { id } });

    if (!patient) {
      throw new NotFoundException(`Paciente con ID ${id} no encontrado`);
    }

    patient.status = 'Inactivo';
    await this.patientRepository.save(patient);

    return {
      message: `Paciente ${patient.firstName} ${patient.lastName} marcado como inactivo`,
    };
  }
}