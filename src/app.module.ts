import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProcessorsModule } from './processors/processors.module';

@Module({
  imports: [ProcessorsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
