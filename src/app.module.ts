import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProcessorsModule } from './processors/processors.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [ProcessorsModule, PrismaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
