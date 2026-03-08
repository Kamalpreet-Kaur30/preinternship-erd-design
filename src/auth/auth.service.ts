import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from './entities/user.entity';

@Injectable()
export class AuthService {

  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async validateGoogleUser(googleUser: any) {

    let user = await this.userRepository.findOne({
      where: { email: googleUser.email },
    });

    if (!user) {
      user = this.userRepository.create({
        email: googleUser.email,
        name: googleUser.name,
        googleId: googleUser.googleId,
      });

      await this.userRepository.save(user);
    }

    return user;
  }

  // 👇 ADD THIS NEW FUNCTION
  async assignRole(email: string, role: string) {

    const user = await this.userRepository.findOne({
      where: { email },
    });

    if (!user) {
      return { message: 'User not found' };
    }

    user.role = role as any;

    await this.userRepository.save(user);

    return {
      message: 'Role assigned successfully',
      user,
    };
  }

}