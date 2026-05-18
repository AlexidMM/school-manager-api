import { Strategy } from 'passport-local';
import { AuthService } from '../auth.service';
declare const MobileLocalStrategy_base: new (...args: [] | [options: import("passport-local").IStrategyOptionsWithRequest] | [options: import("passport-local").IStrategyOptions]) => Strategy & {
    validate(...args: any[]): unknown;
};
export declare class MobileLocalStrategy extends MobileLocalStrategy_base {
    private readonly authService;
    constructor(authService: AuthService);
    validate(email: string, password: string): Promise<{
        id: string;
        email: string;
        fullName: string | null;
        role: string;
        isActive: boolean;
    }>;
}
export {};
