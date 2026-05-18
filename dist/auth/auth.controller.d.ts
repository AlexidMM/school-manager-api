import { Request } from 'express';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    webLogin(req: Request & {
        user?: unknown;
        session?: any;
    }, _login: LoginDto): {
        message: string;
        user: Express.User | null;
        sessionId: string;
        expiresInMs: number;
    };
    mobileLogin(req: Request & {
        user?: unknown;
        session?: any;
    }, _login: LoginDto): {
        message: string;
        user: Express.User | null;
        sessionId: string;
        expiresInMs: number;
    };
    webMe(req: Request & {
        user?: unknown;
    }): {
        user: Express.User | null;
    };
    mobileMe(req: Request & {
        user?: unknown;
    }): {
        user: Express.User | null;
    };
    webLogout(req: Request & {
        logout?: (cb: (err?: unknown) => void) => void;
        session?: any;
    }): {
        message: string;
    };
    mobileLogout(req: Request & {
        logout?: (cb: (err?: unknown) => void) => void;
        session?: any;
    }): {
        message: string;
    };
}
