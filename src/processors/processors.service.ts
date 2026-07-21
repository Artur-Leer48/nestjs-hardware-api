import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProcessorDto } from './dto/create-processor.dto';

@Injectable()
export class ProcessorsService {
    constructor(private readonly prisma: PrismaService){}
    findAll() {
        return this.prisma.processor.findMany();
    }

    create(createProcessorDto: CreateProcessorDto) {
        return this.prisma.processor.create({data: createProcessorDto});
}
}
