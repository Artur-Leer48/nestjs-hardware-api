import { Module } from '@nestjs/common';
import { ProcessorsController } from './processors.controller';

@Module({
  controllers: [ProcessorsController]
})
export class ProcessorsModule {}
