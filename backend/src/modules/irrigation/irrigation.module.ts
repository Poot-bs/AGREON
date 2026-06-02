import { Module } from '@nestjs/common';
import { IrrigationController } from './irrigation.controller';
import { IrrigationRulesController } from './irrigation-rules.controller';
import { IrrigationService } from './irrigation.service';
import { IrrigationRulesService } from './irrigation-rules.service';
import { IrrigationEngineService } from './irrigation-engine.service';
import { ResponseHelper } from '../../common/utils/response.helper';
import { RealtimeModule } from '../realtime/realtime.module';

@Module({
  imports: [RealtimeModule],
  controllers: [IrrigationController, IrrigationRulesController],
  providers: [
    IrrigationService,
    IrrigationRulesService,
    IrrigationEngineService,
    ResponseHelper,
  ],
  exports: [IrrigationService],
})
export class IrrigationModule {}
