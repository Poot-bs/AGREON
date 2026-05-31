import { Controller, Get, Param, ParseUUIDPipe, Post } from '@nestjs/common';
import { AIService } from './ai.service';
import { ResponseHelper } from '../../common/utils/response.helper';

@Controller('ai')
export class AIController {
  constructor(
    private aiService: AIService,
    private response: ResponseHelper,
  ) {}

  @Post('farms/:farmId/recommendations')
  async recommendations(@Param('farmId', ParseUUIDPipe) farmId: string) {
    const data = await this.aiService.generateRecommendations(farmId);
    return this.response.success(data, 'AI recommendations generated');
  }

  @Get('crops/:cropId/yield')
  async predictYield(@Param('cropId', ParseUUIDPipe) cropId: string) {
    const data = await this.aiService.predictYield(cropId);
    return this.response.success(data, 'Yield prediction generated');
  }

  @Get('fields/:fieldId/disease')
  async detectDisease(@Param('fieldId', ParseUUIDPipe) fieldId: string) {
    const data = await this.aiService.detectDisease(fieldId);
    return this.response.success(data, 'Disease analysis complete');
  }

  @Get('fields/:fieldId/irrigation')
  async optimizeIrrigation(@Param('fieldId', ParseUUIDPipe) fieldId: string) {
    const data = await this.aiService.optimizeIrrigation(fieldId);
    return this.response.success(data, 'Irrigation optimization complete');
  }
}
