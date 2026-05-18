import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../common/prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async validateClientUser(client: 'web' | 'mobile', email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });

    if (!user || !user.isActive) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const allowedRoles =
      client === 'web' ? ['admin', 'teacher'] : ['student', 'tutor'];

    if (!allowedRoles.includes(user.role)) {
      throw new UnauthorizedException('Tu rol no tiene acceso a este portal');
    }

    const matches = await bcrypt.compare(password, user.passwordHash);

    if (!matches) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    return this.toSafeUser(user);
  }

  async findById(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } });

    return user ? this.toSafeUser(user) : null;
  }

  toSafeUser(user: { id: string; email: string; fullName: string | null; role: string; isActive: boolean }) {
    return {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      role: user.role,
      isActive: user.isActive,
    };
  }
}
