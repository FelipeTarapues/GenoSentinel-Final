import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsDateString,
  IsNumber,
  IsOptional,
  IsUUID,
  MinLength,
  MaxLength,
} from 'class-validator';

export class ClinicalRecordInDto {
  @ApiProperty({
    description: 'UUID del paciente',
    example: '550e8400-e29b-41d4-a716-446655440001',
  })
  @IsUUID('4', { message: 'El patientId debe ser un UUID válido' })
  @IsNotEmpty({ message: 'El ID del paciente es obligatorio' })
  patientId: string;

  @ApiProperty({
    description: 'ID del tipo de tumor',
    example: 1,
  })
  @IsNumber({}, { message: 'El tumorTypeId debe ser un número' })
  @IsNotEmpty({ message: 'El ID del tipo de tumor es obligatorio' })
  tumorTypeId: number;

  @ApiProperty({
    description: 'Fecha de diagnóstico (formato: YYYY-MM-DD)',
    example: '2024-01-15',
  })
  @IsDateString({}, { message: 'La fecha debe tener formato YYYY-MM-DD' })
  @IsNotEmpty({ message: 'La fecha de diagnóstico es obligatoria' })
  diagnosisDate: string;

  @ApiProperty({
    description: 'Estadio del cáncer',
    example: 'IIA',
    minLength: 1,
    maxLength: 10,
  })
  @IsString()
  @IsNotEmpty({ message: 'El estadio es obligatorio' })
  @MinLength(1, { message: 'El estadio debe tener al menos 1 carácter' })
  @MaxLength(10, { message: 'El estadio no puede exceder 10 caracteres' })
  stage: string;

  @ApiProperty({
    description: 'Protocolo de tratamiento',
    example: 'Quimioterapia AC-T seguida de radioterapia',
    required: false,
  })
  @IsString()
  @IsOptional()
  treatmentProtocol?: string;

  @ApiProperty({
    description: 'Notas adicionales',
    example: 'Respuesta favorable al tratamiento inicial',
    required: false,
  })
  @IsString()
  @IsOptional()
  notes?: string;
}