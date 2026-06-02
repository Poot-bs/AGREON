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
import { IrrigationService } from './irrigation.service';
import { CreateIrrigationDto, UpdateIrrigationDto } from './dto/irrigation.dto';
import { AuthUser } from '../../common/decorators/auth-user.decorator';
import { AuthenticatedUser } from '../../common/types';
import { ResponseHelper } from '../../common/utils/response.helper';

@Controller('irrigation')
export class IrrigationController {
  constructor(
    private irrigationService: IrrigationService,
    private response: ResponseHelper,
  ) {}

  @Post()
  async create(
    @AuthUser() user: AuthenticatedUser,
    @Body() dto: CreateIrrigationDto,
  ) {
    const zone = await this.irrigationService.create(user, dto);
    return this.response.success(zone, 'Irrigation zone created');
  }

  @Get()
  async findAll(
    @AuthUser() user: AuthenticatedUser,
    @Query('fieldId', ParseUUIDPipe) fieldId: string,
  ) {
    const zones = await this.irrigationService.findAllForField(fieldId, user);
    return this.response.success(zones, 'Irrigation zones retrieved');
  }

  @Get(':id')
  async findOne(
    @Param('id', ParseUUIDPipe) id: string,
    @AuthUser() user: AuthenticatedUser,
  ) {
    const zone = await this.irrigationService.findOne(id, user);
    return this.response.success(zone, 'Irrigation zone retrieved');
  }

  @Patch(':id')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @AuthUser() user: AuthenticatedUser,
    @Body() dto: UpdateIrrigationDto,
  ) {
    const zone = await this.irrigationService.update(id, user, dto);
    return this.response.success(zone, 'Irrigation zone updated');
  }

  @Delete(':id')
  async remove(
    @Param('id', ParseUUIDPipe) id: string,
    @AuthUser() user: AuthenticatedUser,
  ) {
    const result = await this.irrigationService.remove(id, user);
    return this.response.success(result, 'Irrigation zone deleted');
  }

  @Post(':id/start')
  async start(
    @Param('id', ParseUUIDPipe) id: string,
    @AuthUser() user: AuthenticatedUser,
  ) {
    const zone = await this.irrigationService.start(id, user);
    return this.response.success(zone, 'Irrigation started');
  }

  @Post(':id/stop')
  async stop(
    @Param('id', ParseUUIDPipe) id: string,
    @AuthUser() user: AuthenticatedUser,
  ) {
    const zone = await this.irrigationService.stop(id, user);
    return this.response.success(zone, 'Irrigation stopped');
  }
}
