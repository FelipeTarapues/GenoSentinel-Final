import { ApiProperty } from '@nestjs/swagger';

export class TumorTypeOutDto {
  @ApiProperty({
    description: 'ID del tipo de tumor',
    example: 1,
  })
  id: number;

  @ApiProperty({
    description: 'Nombre del tipo de tumor',
    example: 'Cáncer de Mama',
  })
  name: string;

  @ApiProperty({
    description: 'Sistema afectado',
    example: 'Sistema Mamario',
  })
  systemAffected: string;

  @ApiProperty({
    description: 'Descripción del tumor',
    example: 'Tumor maligno en tejido mamario',
  })
  description: string;

  @ApiProperty({
    description: 'Fecha de creación',
    example: '2024-11-20T10:00:00Z',
  })
  createdAt: Date;

  static fromEntity(tumorType: any): TumorTypeOutDto {
    return {
      id: tumorType.id,
      name: tumorType.name,
      systemAffected: tumorType.systemAffected,
      description: tumorType.description,
      createdAt: tumorType.createdAt,
    };
  }
}