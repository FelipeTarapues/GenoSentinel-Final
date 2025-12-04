import { ApiProperty } from '@nestjs/swagger';

export class ClinicalRecordOutDto {
  @ApiProperty({
    description: 'UUID de la historia clínica',
    example: '650e8400-e29b-41d4-a716-446655440001',
  })
  id: string;

  @ApiProperty({
    description: 'UUID del paciente',
    example: '550e8400-e29b-41d4-a716-446655440001',
  })
  patientId: string;

  @ApiProperty({
    description: 'Nombre completo del paciente',
    example: 'María González',
  })
  patientName: string;

  @ApiProperty({
    description: 'ID del tipo de tumor',
    example: 1,
  })
  tumorTypeId: number;

  @ApiProperty({
    description: 'Nombre del tipo de tumor',
    example: 'Cáncer de Mama',
  })
  tumorTypeName: string;

  @ApiProperty({
    description: 'Fecha de diagnóstico',
    example: '2024-01-15',
  })
  diagnosisDate: string;

  @ApiProperty({
    description: 'Estadio del cáncer',
    example: 'IIA',
  })
  stage: string;

  @ApiProperty({
    description: 'Protocolo de tratamiento',
    example: 'Quimioterapia AC-T seguida de radioterapia',
  })
  treatmentProtocol: string;

  @ApiProperty({
    description: 'Notas adicionales',
    example: 'Respuesta favorable al tratamiento inicial',
  })
  notes: string;

  @ApiProperty({
    description: 'Fecha de creación',
    example: '2024-01-15T10:00:00Z',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Fecha de última actualización',
    example: '2024-01-15T10:00:00Z',
  })
  updatedAt: Date;

  static fromEntity(clinicalRecord: any): ClinicalRecordOutDto {
    return {
      id: clinicalRecord.id,
      patientId: clinicalRecord.patientId,
      patientName: clinicalRecord.patient
        ? `${clinicalRecord.patient.firstName} ${clinicalRecord.patient.lastName}`
        : 'N/A',
      tumorTypeId: clinicalRecord.tumorTypeId,
      tumorTypeName: clinicalRecord.tumorType
        ? clinicalRecord.tumorType.name
        : 'N/A',
      diagnosisDate: clinicalRecord.diagnosisDate,
      stage: clinicalRecord.stage,
      treatmentProtocol: clinicalRecord.treatmentProtocol,
      notes: clinicalRecord.notes,
      createdAt: clinicalRecord.createdAt,
      updatedAt: clinicalRecord.updatedAt,
    };
  }
}