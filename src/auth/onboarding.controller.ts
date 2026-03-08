import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UserRole } from './entities/user.entity';

@Controller('onboarding')
export class OnboardingController {
  constructor(private readonly authService: AuthService) {}

  @Post('patient')
  async patientOnboarding(@Body('email') email: string) {
    return this.authService.assignRole(email, UserRole.PATIENT);
  }

  @Post('doctor')
  async doctorOnboarding(@Body('email') email: string) {
    return this.authService.assignRole(email, UserRole.DOCTOR);
  }
}