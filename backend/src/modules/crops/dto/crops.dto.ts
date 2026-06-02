import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  IsDateString,
  MinLength,
} from 'class-validator';
import { CropHealthStatus, GrowthStage } from '@prisma/client';

export class CreateCropDto {
  @IsUUID()
  fieldId!: string;

  @IsString()
  @MinLength(2)
  type!: string;

  @IsOptional()
  @IsString()
  variety?: string;

  @IsOptional()
  @IsEnum(GrowthStage)
  growthStage?: GrowthStage;

  @IsOptional()
  @IsEnum(CropHealthStatus)
  healthStatus?: CropHealthStatus;

  @IsOptional()
  @IsNumber()
  yieldPrediction?: number;

  @IsOptional()
  @IsDateString()
  plantedAt?: string;
}

export class UpdateCropDto {
  @IsOptional()
  @IsString()
  @MinLength(2)
  type?: string;

  @IsOptional()
  @IsString()
  variety?: string;

  @IsOptional()
  @IsEnum(GrowthStage)
  growthStage?: GrowthStage;

  @IsOptional()
  @IsEnum(CropHealthStatus)
  healthStatus?: CropHealthStatus;

  @IsOptional()
  @IsNumber()
  yieldPrediction?: number;

  @IsOptional()
  @IsDateString()
  plantedAt?: string;
}
