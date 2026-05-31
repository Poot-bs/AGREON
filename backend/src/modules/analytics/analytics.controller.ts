import { Controller, Get, Param, ParseUUIDPipe } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { AuthUser } from '../../common/decorators/auth-user.decorator';
import { AuthenticatedUser } from '../../common/types';
import { ResponseHelper } from '../../common/utils/response.helper';

@Controller('analytics')
export class AnalyticsController {
  constructor(
    private analyticsService: AnalyticsService,
    private response: ResponseHelper,
  ) {}

  @Get('farms/:farmId/performance')
  async farmPerformance(
    @Param('farmId', ParseUUIDPipe) farmId: string,
    @AuthUser() user: AuthenticatedUser,
  ) {
    const data = await this.analyticsService.getFarmPerformance(farmId, user);
    return this.response.success(data, 'Farm performance retrieved');
  }
}
