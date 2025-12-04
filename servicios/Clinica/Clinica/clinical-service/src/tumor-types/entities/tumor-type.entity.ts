import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';
//import { ClinicalRecord } from '../../clinical-records/entities/clinical-record.entity';

@Entity('tumor_types')
export class TumorType {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 200, unique: true })
  name: string;

  @Column({ type: 'varchar', length: 200, name: 'system_affected' })
  systemAffected: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  // @OneToMany(() => ClinicalRecord, (record) => record.tumorType)
  // clinicalRecords: ClinicalRecord[];
}