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
import { SensorsService } from './sensors.service';
import { CreateSensorDto, UpdateSensorDto, CreateReadingDto } from './dto/sensors.dto';
import { AuthUser } from '../../common/decorators/auth-user.decorator';
import { AuthenticatedUser } from '../../common/types';
import { ResponseHelper } from '../../common/utils/response.helper';

@Controller('sensors')
export class SensorsController {
  constructor(
    private sensorsService: SensorsService,
    private response: ResponseHelper,
  ) {}

  @Post()
  async create(
    @AuthUser() user: AuthenticatedUser,
    @Body() dto: CreateSensorDto,
  ) {
    const sensor = await this.sensorsService.create(user, dto);
    return this.response.success(sensor, 'Sensor created');
  }

  @Get()
  async findAll(
    @AuthUser() user: AuthenticatedUser,
    @Query('fieldId', ParseUUIDPipe) fieldId: string,
  ) {
    const sensors = await this.sensorsService.findAllForField(fieldId, user);
    return this.response.success(sensors, 'Sensors retrieved');
  }

  @Get(':id')
  async findOne(
    @Param('id', ParseUUIDPipe) id: string,
    @AuthUser() user: AuthenticatedUser,
  ) {
    const sensor = await this.sensorsService.findOne(id, user);
    return this.response.success(sensor, 'Sensor retrieved');
  }

  @Patch(':id')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @AuthUser() user: AuthenticatedUser,
    @Body() dto: UpdateSensorDto,
  ) {
    const sensor = await this.sensorsService.update(id, user, dto);
    return this.response.success(sensor, 'Sensor updated');
  }

  @Delete(':id')
  async remove(
    @Param('id', ParseUUIDPipe) id: string,
    @AuthUser() user: AuthenticatedUser,
  ) {
    const result = await this.sensorsService.remove(id, user);
    return this.response.success(result, 'Sensor deleted');
  }

  @Post(':id/readings')
  async addReading(
    @Param('id', ParseUUIDPipe) id: string,
    @AuthUser() user: AuthenticatedUser,
    @Body() dto: CreateReadingDto,
  ) {
    const reading = await this.sensorsService.addReading(id, user, dto);
    return this.response.success(reading, 'Reading recorded');
  }

  @Get(':id/readings')
  async getReadings(
    @Param('id', ParseUUIDPipe) id: string,
    @AuthUser() user: AuthenticatedUser,
    @Query('limit') limit?: string,
  ) {
    const readings = await this.sensorsService.getReadings(
      id,
      user,
      limit ? parseInt(limit, 10) : 100,
    );
    return this.response.success(readings, 'Readings retrieved');
  }
}
