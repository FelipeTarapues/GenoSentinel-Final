import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsDateString,
  IsEnum,
  IsOptional,
  MinLength,
  MaxLength,
} from 'class-validator';

export class PatientInDto {
  @ApiProperty({
    description: 'Nombre del paciente',
    example: 'María',
    minLength: 2,
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  @MinLength(2, { message: 'El nombre debe tener al menos 2 caracteres' })
  @MaxLength(100, { message: 'El nombre no puede exceder 100 caracteres' })
  firstName: string;

  @ApiProperty({
    description: 'Apellido del paciente',
    example: 'González',
    minLength: 2,
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty({ message: 'El apellido es obligatorio' })
  @MinLength(2, { message: 'El apellido debe tener al menos 2 caracteres' })
  @MaxLength(100, { message: 'El apellido no puede exceder 100 caracteres' })
  lastName: string;

  @ApiProperty({
    description: 'Fecha de nacimiento (formato: YYYY-MM-DD)',
    example: '1975-03-15',
  })
  @IsDateString({}, { message: 'La fecha debe tener formato YYYY-MM-DD' })
  @IsNotEmpty({ message: 'La fecha de nacimiento es obligatoria' })
  birthDate: string;

  @ApiProperty({
    description: 'Género del paciente',
    enum: ['M', 'F', 'Other'],
    example: 'F',
  })
  @IsEnum(['M', 'F', 'Other'], {
    message: 'El género debe ser M, F u Other',
  })
  @IsNotEmpty({ message: 'El género es obligatorio' })
  gender: 'M' | 'F' | 'Other';

  @ApiProperty({
    description: 'Estado del paciente',
    example: 'Activo',
    required: false,
    default: 'Activo',
  })
  @IsString()
  @IsOptional()
  status?: string;
}