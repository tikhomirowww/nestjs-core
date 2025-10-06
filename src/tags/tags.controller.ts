import { Body, Controller, Delete, Get, Post, Query } from '@nestjs/common';
import { TagsService } from './providers/tags.service';
import { createTagDto } from './dtos/create-tag.dto';

@Controller('tags')
export class TagsController {
  constructor(private readonly tagsService: TagsService) {}

  @Get()
  public findAll() {
    return this.tagsService.findAll();
  }

  @Post()
  public create(@Body() createTagDto: createTagDto) {
    return this.tagsService.create(createTagDto);
  }

  @Delete()
  public async delete(@Query('id') id: string) {
    return await this.tagsService.delete(id);
  }

  @Delete('soft-delete')
  public async softDelete(@Query('id') id: string) {
    return await this.tagsService.softRemove(id);
  }
}
