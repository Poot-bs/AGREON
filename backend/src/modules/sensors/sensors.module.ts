import { Module } from '@nestjs/common';
import { SensorsController } from './sensors.controller';
import { SensorsService } from './sensors.service';
import { ResponseHelper } from '../../common/utils/response.helper';
import { RealtimeModule } from '../realtime/realtime.module';

@Module({
  imports: [RealtimeModule],
  controllers: [SensorsController],
  providers: [SensorsService, ResponseHelper],
  exports: [SensorsService],
})
export class SensorsModule {}
