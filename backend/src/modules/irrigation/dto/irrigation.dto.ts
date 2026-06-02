import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';
import { IrrigationMode, IrrigationStatus } from '@prisma/client';

export class CreateIrrigationDto {
  @IsUUID()
  fieldId!: string;

  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsEnum(IrrigationStatus)
  status?: IrrigationStatus;

  @IsOptional()
  @IsEnum(IrrigationMode)
  mode?: IrrigationMode;

  @IsOptional()
  @IsNumber()
  targetMoisture?: number;
}

export class UpdateIrrigationDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsEnum(IrrigationStatus)
  status?: IrrigationStatus;

  @IsOptional()
  @IsEnum(IrrigationMode)
  mode?: IrrigationMode;

  @IsOptional()
  @IsNumber()
  waterUsage?: number;

  @IsOptional()
  @IsNumber()
  targetMoisture?: number;
}
