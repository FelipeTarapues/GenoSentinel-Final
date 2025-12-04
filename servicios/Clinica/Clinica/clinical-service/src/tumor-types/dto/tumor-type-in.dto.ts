import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  MinLength,
  MaxLength,
} from 'class-validator';

export class TumorTypeInDto {
  @ApiProperty({
    description: 'Nombre del tipo de tumor',
    example: 'Cáncer de Mama',
    minLength: 3,
    maxLength: 200,
  })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  @MinLength(3, { message: 'El nombre debe tener al menos 3 caracteres' })
  @MaxLength(200, { message: 'El nombre no puede exceder 200 caracteres' })
  name: string;

  @ApiProperty({
    description: 'Sistema afectado por el tumor',
    example: 'Sistema Mamario',
    minLength: 3,
    maxLength: 200,
  })
  @IsString()
  @IsNotEmpty({ message: 'El sistema afectado es obligatorio' })
  @MinLength(3, {
    message: 'El sistema afectado debe tener al menos 3 caracteres',
  })
  @MaxLength(200, {
    message: 'El sistema afectado no puede exceder 200 caracteres',
  })
  systemAffected: string;

  @ApiProperty({
    description: 'Descripción del tipo de tumor',
    example: 'Tumor maligno en tejido mamario',
    required: false,
  })
  @IsString()
  @IsOptional()
  description?: string;
}