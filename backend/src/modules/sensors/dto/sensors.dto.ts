import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  MinLength,
} from 'class-validator';
import { SensorType, SensorStatus } from '@prisma/client';

export class CreateSensorDto {
  @IsUUID()
  fieldId!: string;

  @IsString()
  @MinLength(2)
  name!: string;

  @IsEnum(SensorType)
  type!: SensorType;

  @IsOptional()
  @IsEnum(SensorStatus)
  status?: SensorStatus;

  @IsOptional()
  @IsString()
  unit?: string;
}

export class UpdateSensorDto {
  @IsOptional()
  @IsString()
  @MinLength(2)
  name?: string;

  @IsOptional()
  @IsEnum(SensorType)
  type?: SensorType;

  @IsOptional()
  @IsEnum(SensorStatus)
  status?: SensorStatus;

  @IsOptional()
  @IsString()
  unit?: string;
}

export class CreateReadingDto {
  @IsNumber()
  value!: number;

  @IsOptional()
  @IsString()
  unit?: string;
}
