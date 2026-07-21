import { Injectable } from '@nestjs/common';

@Injectable()
export class ProcessorsService {
    findAll(): string {
        return 'Processor List';
    }
}
