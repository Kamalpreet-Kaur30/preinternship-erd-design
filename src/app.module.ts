// src/app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { DoctorModule } from './doctor/doctor.module';
import { PatientModule } from './patient/patient.module';
import { AvailabilityModule } from './availability/availability.module';
import { User } from './auth/entities/user.entity';
import { Doctor } from './doctor/entities/doctor.entity';
import { Patient } from './patient/entities/patient.entity';
import { Availability } from './availability/entities/availability.entity';
import { HelloController } from './hello/hello.controller';

@Module({
  imports: [
    AuthModule,
    DoctorModule,
    PatientModule,
    AvailabilityModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',  // replace with your PGAdmin username
      password: '1234',  // replace with your PGAdmin password
      database: 'appointment_db',      // create a DB in PGAdmin and put its name here
      entities: [User, Doctor, Patient, Availability],
      synchronize: true,  // auto-create tables (only for dev)
    }),
  ],
  controllers: [HelloController],
})
export class AppModule {}