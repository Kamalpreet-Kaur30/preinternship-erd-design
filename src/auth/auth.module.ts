import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AuthController } from './auth.controller';
import { OnboardingController } from './onboarding.controller';
import { AuthService } from './auth.service';
import { GoogleStrategy } from './google.strategy';
import { User } from './entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [AuthController, OnboardingController],
  providers: [AuthService, GoogleStrategy],
})
export class AuthModule {}