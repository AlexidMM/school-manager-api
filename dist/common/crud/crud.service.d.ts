import { PrismaService } from '../prisma/prisma.service';
export declare abstract class CrudService {
    protected readonly prisma: PrismaService;
    protected readonly delegateName: string;
    protected constructor(prisma: PrismaService, delegateName: string);
    protected get delegate(): any;
    findAll(): any;
    findOne(id: string): any;
    create(data: Record<string, unknown>): any;
    update(id: string, data: Record<string, unknown>): any;
}
