import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  ParseUUIDPipe,
} from '@nestjs/common';
import { FarmsService } from './farms.service';
import { CreateFarmDto, UpdateFarmDto } from './dto/farms.dto';
import { AuthUser } from '../../common/decorators/auth-user.decorator';
import { AuthenticatedUser } from '../../common/types';
import { ResponseHelper } from '../../common/utils/response.helper';

@Controller('farms')
export class FarmsController {
  constructor(
    private farmsService: FarmsService,
    private response: ResponseHelper,
  ) {}

  @Post()
  async create(
    @AuthUser() user: AuthenticatedUser,
    @Body() dto: CreateFarmDto,
  ) {
    const farm = await this.farmsService.create(user.id, dto);
    return this.response.success(farm, 'Farm created');
  }

  @Get()
  async findAll(@AuthUser() user: AuthenticatedUser) {
    const farms = await this.farmsService.findAllForUser(user);
    return this.response.success(farms, 'Farms retrieved');
  }

  @Get(':id')
  async findOne(
    @Param('id', ParseUUIDPipe) id: string,
    @AuthUser() user: AuthenticatedUser,
  ) {
    const farm = await this.farmsService.findOne(id, user);
    return this.response.success(farm, 'Farm retrieved');
  }

  @Patch(':id')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @AuthUser() user: AuthenticatedUser,
    @Body() dto: UpdateFarmDto,
  ) {
    const farm = await this.farmsService.update(id, user, dto);
    return this.response.success(farm, 'Farm updated');
  }

  @Delete(':id')
  async remove(
    @Param('id', ParseUUIDPipe) id: string,
    @AuthUser() user: AuthenticatedUser,
  ) {
    const result = await this.farmsService.remove(id, user);
    return this.response.success(result, 'Farm deleted');
  }

  @Post(':id/recalculate-health')
  async recalculateHealth(
    @Param('id', ParseUUIDPipe) id: string,
    @AuthUser() user: AuthenticatedUser,
  ) {
    await this.farmsService.findOne(id, user);
    const score = await this.farmsService.recalculateHealthScore(id);
    return this.response.success({ healthScore: score }, 'Health score recalculated');
  }
}
