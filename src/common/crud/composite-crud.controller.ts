import { Body, Controller, Get, Inject, Param, Patch, Post, Type } from '@nestjs/common';

export function createCompositeCrudController<TService>(
  path: string,
  serviceToken: Type<TService>,
) {
  @Controller(path)
  class GeneratedCompositeCrudController {
    constructor(@Inject(serviceToken) public readonly service: any) {}

    @Get()
    findAll() {
      return this.service.findAll();
    }

    @Get(':announcementId/:studentGroupId')
    findOne(
      @Param('announcementId') announcementId: string,
      @Param('studentGroupId') studentGroupId: string,
    ) {
      return this.service.findOne(announcementId, studentGroupId);
    }

    @Post()
    create(@Body() body: Record<string, unknown>) {
      return this.service.create(body);
    }

    @Patch(':announcementId/:studentGroupId')
    update(
      @Param('announcementId') announcementId: string,
      @Param('studentGroupId') studentGroupId: string,
      @Body() body: Record<string, unknown>,
    ) {
      return this.service.update(announcementId, studentGroupId, body);
    }
  }

  return GeneratedCompositeCrudController;
}
