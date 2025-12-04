import { ApiProperty } from '@nestjs/swagger';

export class PatientOutDto {
  @ApiProperty({
    description: 'UUID del paciente',
    example: '550e8400-e29b-41d4-a716-446655440001',
  })
  id: string;

  @ApiProperty({
    description: 'Nombre completo del paciente',
    example: 'María González',
  })
  fullName: string;

  @ApiProperty({
    description: 'Edad actual del paciente',
    example: 49,
  })
  age: number;

  @ApiProperty({
    description: 'Género del paciente',
    enum: ['M', 'F', 'Other'],
    example: 'F',
  })
  gender: string;

  @ApiProperty({
    description: 'Estado del paciente',
    example: 'Activo',
  })
  status: string;

  @ApiProperty({
    description: 'Fecha de creación',
    example: '2024-11-17T10:00:00Z',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Fecha de última actualización',
    example: '2024-11-17T10:00:00Z',
  })
  updatedAt: Date;

  static fromEntity(patient: any): PatientOutDto {
    const age = this.calculateAge(new Date(patient.birthDate));

    return {
      id: patient.id,
      fullName: `${patient.firstName} ${patient.lastName}`,
      age,
      gender: patient.gender,
      status: patient.status,
      createdAt: patient.createdAt,
      updatedAt: patient.updatedAt,
    };
  }

  private static calculateAge(birthDate: Date): number {
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age;
  }
}