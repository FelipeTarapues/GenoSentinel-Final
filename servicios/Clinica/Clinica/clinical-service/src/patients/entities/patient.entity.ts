import {
  Entity,
  Column,
  PrimaryColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { ClinicalRecord } from 'src/clinical-records/entities/clinical-records.entity';

@Entity('patients')
export class Patient {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id: string;

  @Column({ type: 'varchar', length: 100, name: 'first_name' })
  firstName: string;

  @Column({ type: 'varchar', length: 100, name: 'last_name' })
  lastName: string;

  @Column({ type: 'date', name: 'birth_date' })
  birthDate: Date;

  @Column({ type: 'enum', enum: ['M', 'F', 'Other'] })
  gender: 'M' | 'F' | 'Other';

  @Column({ type: 'varchar', length: 50, default: 'Activo' })
  status: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @OneToMany(() => ClinicalRecord, (record) => record.patient)
  clinicalRecords: ClinicalRecord[];
}