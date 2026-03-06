// src/availability/entities/availability.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Doctor } from '../../doctor/entities/doctor.entity';

@Entity('availability')
export class Availability {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Doctor, doctor => doctor.availabilities)
  doctor: Doctor;

  @Column()
  day: string; // e.g., Monday, Tuesday

  @Column()
  startTime: string; // e.g., '09:00'

  @Column()
  endTime: string; // e.g., '17:00'
}