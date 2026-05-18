import { Injectable } from '@nestjs/common';
import { PassportSerializer } from '@nestjs/passport';
import { AuthService } from '../auth.service';

@Injectable()
export class SessionSerializer extends PassportSerializer {
  constructor(private readonly authService: AuthService) {
    super();
  }

  serializeUser(user: { id: string }, done: (err: unknown, id?: unknown) => void) {
    done(null, user.id);
  }

  async deserializeUser(userId: string, done: (err: unknown, user?: unknown) => void) {
    try {
      const user = await this.authService.findById(userId);
      done(null, user ?? undefined);
    } catch (error) {
      done(error);
    }
  }
}
