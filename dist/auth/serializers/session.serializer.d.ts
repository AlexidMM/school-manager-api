import { PassportSerializer } from '@nestjs/passport';
import { AuthService } from '../auth.service';
export declare class SessionSerializer extends PassportSerializer {
    private readonly authService;
    constructor(authService: AuthService);
    serializeUser(user: {
        id: string;
    }, done: (err: unknown, id?: unknown) => void): void;
    deserializeUser(userId: string, done: (err: unknown, user?: unknown) => void): Promise<void>;
}
