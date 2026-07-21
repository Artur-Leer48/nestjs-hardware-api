import { Controller, Get, Post, Body } from '@nestjs/common';
import { ProcessorsService } from './processors.service';
import { CreateProcessorDto } from './dto/create-processor.dto';

@Controller('processors')
export class ProcessorsController {
  constructor(private readonly processorsService: ProcessorsService) {}

  @Get('')
  findAll() {
    return this.processorsService.findAll();
  }

  @Post()
  create(@Body() createProcessorDto: CreateProcessorDto){
    return this.processorsService.create(createProcessorDto);
  }

}
