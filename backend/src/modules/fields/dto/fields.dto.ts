import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  MinLength,
} from 'class-validator';
import { FieldStatus } from '@prisma/client';

export class CreateFieldDto {
  @IsUUID()
  farmId!: string;

  @IsString()
  @MinLength(2)
  name!: string;

  @IsNumber()
  area!: number;

  @IsOptional()
  @IsString()
  areaUnit?: string;

  @IsOptional()
  @IsEnum(FieldStatus)
  status?: FieldStatus;

  @IsOptional()
  @IsNumber()
  latitude?: number;

  @IsOptional()
  @IsNumber()
  longitude?: number;
}

export class UpdateFieldDto {
  @IsOptional()
  @IsString()
  @MinLength(2)
  name?: string;

  @IsOptional()
  @IsNumber()
  area?: number;

  @IsOptional()
  @IsString()
  areaUnit?: string;

  @IsOptional()
  @IsEnum(FieldStatus)
  status?: FieldStatus;

  @IsOptional()
  @IsNumber()
  latitude?: number;

  @IsOptional()
  @IsNumber()
  longitude?: number;
}
