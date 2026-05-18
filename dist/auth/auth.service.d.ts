import { PrismaService } from '../common/prisma/prisma.service';
export declare class AuthService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    validateClientUser(client: 'web' | 'mobile', email: string, password: string): Promise<{
        id: string;
        email: string;
        fullName: string | null;
        role: string;
        isActive: boolean;
    }>;
    findById(id: string): Promise<{
        id: string;
        email: string;
        fullName: string | null;
        role: string;
        isActive: boolean;
    } | null>;
    toSafeUser(user: {
        id: string;
        email: string;
        fullName: string | null;
        role: string;
        isActive: boolean;
    }): {
        id: string;
        email: string;
        fullName: string | null;
        role: string;
        isActive: boolean;
    };
}
