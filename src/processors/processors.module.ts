import { Module } from '@nestjs/common';
import { ProcessorsController } from './processors.controller';
import { ProcessorsService } from './processors.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  controllers: [ProcessorsController],
  providers: [ProcessorsService],
  imports: [PrismaModule]
})
export class ProcessorsModule {}
