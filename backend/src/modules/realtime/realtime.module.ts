import { Module } from '@nestjs/common';
import { RealtimeGateway } from './realtime.gateway';
import { SensorSimulatorService } from './sensor-simulator.service';

@Module({
  providers: [RealtimeGateway, SensorSimulatorService],
  exports: [RealtimeGateway],
})
export class RealtimeModule {}
