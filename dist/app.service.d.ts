import { PrismaService } from './common/prisma/prisma.service';
export declare class AppService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    health(): {
        status: string;
        service: string;
    };
    databaseHealth(): Promise<{
        status: string;
        database: string;
        probe: number;
    }>;
}
