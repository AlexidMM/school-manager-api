import { AppService } from './app.service';
export declare class AppController {
    private readonly appService;
    constructor(appService: AppService);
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
