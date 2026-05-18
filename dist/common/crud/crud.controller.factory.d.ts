import { Type } from '@nestjs/common';
import { CrudService } from './crud.service';
export declare function createCrudController<TService extends CrudService>(path: string, serviceToken: Type<TService>): {
    new (service: TService): {
        readonly service: TService;
        findAll(): any;
        findOne(id: string): any;
        create(body: Record<string, unknown>): any;
        update(id: string, body: Record<string, unknown>): any;
    };
};
