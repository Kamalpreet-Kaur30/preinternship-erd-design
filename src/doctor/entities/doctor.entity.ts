// src/doctor/entities/doctor.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, OneToOne, JoinColumn, OneToMany } from 'typeorm';
import { User } from '../../auth/entities/user.entity';
import { Availability } from '../../availability/entities/availability.entity';

@Entity('doctors')
export class Doctor {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(() => User)
  @JoinColumn()
  user: User;

  @Column()
  specialization: string;

  @Column()
  experience: number;

  @OneToMany(() => Availability, availability => availability.doctor)
  availabilities: Availability[];
}