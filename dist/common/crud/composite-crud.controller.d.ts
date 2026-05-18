import { Type } from '@nestjs/common';
export declare function createCompositeCrudController<TService>(path: string, serviceToken: Type<TService>): {
    new (service: any): {
        readonly service: any;
        findAll(): any;
        findOne(announcementId: string, studentGroupId: string): any;
        create(body: Record<string, unknown>): any;
        update(announcementId: string, studentGroupId: string, body: Record<string, unknown>): any;
    };
};
