import { Body, Controller, Get, Inject, Param, Patch, Post, Type } from '@nestjs/common';
import { CrudService } from './crud.service';

export function createCrudController<TService extends CrudService>(
  path: string,
  serviceToken: Type<TService>,
) {
  @Controller(path)
  class GeneratedCrudController {
    constructor(@Inject(serviceToken) public readonly service: TService) {}

    @Get()
    findAll() {
      return this.service.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
      return this.service.findOne(id);
    }

    @Post()
    create(@Body() body: Record<string, unknown>) {
      return this.service.create(body);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() body: Record<string, unknown>) {
      return this.service.update(id, body);
    }
  }

  return GeneratedCrudController;
}
