import { Controller, Get } from '@nestjs/common';
import { ProcessorsService } from './processors.service';

@Controller('processors')
export class ProcessorsController {
  constructor(private readonly processorsService: ProcessorsService) {}

  @Get('dd')
  findAll(): string {
    return this.processorsService.findAll();
  }
}
