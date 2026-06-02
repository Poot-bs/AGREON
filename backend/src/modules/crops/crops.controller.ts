import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  ParseUUIDPipe,
} from '@nestjs/common';
import { CropsService } from './crops.service';
import { CreateCropDto, UpdateCropDto } from './dto/crops.dto';
import { AuthUser } from '../../common/decorators/auth-user.decorator';
import { AuthenticatedUser } from '../../common/types';
import { ResponseHelper } from '../../common/utils/response.helper';

@Controller('crops')
export class CropsController {
  constructor(
    private cropsService: CropsService,
    private response: ResponseHelper,
  ) {}

  @Post()
  async create(
    @AuthUser() user: AuthenticatedUser,
    @Body() dto: CreateCropDto,
  ) {
    const crop = await this.cropsService.create(user, dto);
    return this.response.success(crop, 'Crop created');
  }

  @Get()
  async findAll(
    @AuthUser() user: AuthenticatedUser,
    @Query('fieldId', ParseUUIDPipe) fieldId: string,
  ) {
    const crops = await this.cropsService.findAllForField(fieldId, user);
    return this.response.success(crops, 'Crops retrieved');
  }

  @Get(':id')
  async findOne(
    @Param('id', ParseUUIDPipe) id: string,
    @AuthUser() user: AuthenticatedUser,
  ) {
    const crop = await this.cropsService.findOne(id, user);
    return this.response.success(crop, 'Crop retrieved');
  }

  @Patch(':id')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @AuthUser() user: AuthenticatedUser,
    @Body() dto: UpdateCropDto,
  ) {
    const crop = await this.cropsService.update(id, user, dto);
    return this.response.success(crop, 'Crop updated');
  }

  @Delete(':id')
  async remove(
    @Param('id', ParseUUIDPipe) id: string,
    @AuthUser() user: AuthenticatedUser,
  ) {
    const result = await this.cropsService.remove(id, user);
    return this.response.success(result, 'Crop deleted');
  }
}
