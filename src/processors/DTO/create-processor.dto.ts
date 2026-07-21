import {
  IsInt,
  IsOptional,
  IsPositive,
  IsString,
} from 'class-validator';

export class CreateProcessorDto {
  @IsString()
  name!: string;

  @IsInt()
  @IsPositive()
  manufacturerId!: number;

  @IsInt()
  @IsPositive()
  cores!: number;

  @IsInt()
  @IsPositive()
  threads!: number;

  @IsInt()
  @IsPositive()
  baseClockMhz!: number;

  @IsOptional()
  @IsInt()
  @IsPositive()
  boostClockMhz?: number;

  @IsString()
  socket!: string;
}
