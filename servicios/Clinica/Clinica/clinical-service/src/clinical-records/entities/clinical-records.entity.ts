import {
  Entity,
  Column,
  PrimaryColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Patient } from '../../patients/entities/patient.entity';
import { TumorType } from '../../tumor-types/entities/tumor-type.entity';

@Entity('clinical_records')
export class ClinicalRecord {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id: string;

  @Column({ type: 'varchar', length: 36, name: 'patient_id' })
  patientId: string;

  @Column({ type: 'int', name: 'tumor_type_id' })
  tumorTypeId: number;

  @Column({ type: 'date', name: 'diagnosis_date' })
  diagnosisDate: Date;

  @Column({ type: 'varchar', length: 10 })
  stage: string;

  @Column({ type: 'text', nullable: true, name: 'treatment_protocol' })
  treatmentProtocol: string;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @ManyToOne(() => Patient, (patient) => patient.clinicalRecords)
  @JoinColumn({ name: 'patient_id' })
  patient: Patient;

  @ManyToOne(() => TumorType)
  @JoinColumn({ name: 'tumor_type_id' })
  tumorType: TumorType;
}