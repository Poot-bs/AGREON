import { Module } from '@nestjs/common';
import { AnalyticsController } from './analytics.controller';
import { AnalyticsService } from './analytics.service';
import { ResponseHelper } from '../../common/utils/response.helper';

@Module({
  controllers: [AnalyticsController],
  providers: [AnalyticsService, ResponseHelper],
  exports: [AnalyticsService],
})
export class AnalyticsModule {}
