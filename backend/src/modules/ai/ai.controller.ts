import { Controller, Get, Param, ParseUUIDPipe, Post, UploadedFile, UseInterceptors, BadRequestException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { AIService } from './ai.service';
import { ResponseHelper } from '../../common/utils/response.helper';

import { Public } from '../../common/decorators/auth.decorators';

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

  @Public()
  @Post('analyze-image')
  @UseInterceptors(FileInterceptor('image'))
  async analyzeImage(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('Image file is required');
    }

    // Drone readiness: if passing a base64 payload in the body instead of multipart, 
    // it can be handled here in the future. For now, Multer parses the multipart file.
    
    const data = await this.aiService.analyzePlantImage(file.buffer, file.mimetype);
    return this.response.success(data, 'Image analysis complete');
  }

  @Get('fields/:fieldId/irrigation')
  async optimizeIrrigation(@Param('fieldId', ParseUUIDPipe) fieldId: string) {
    const data = await this.aiService.optimizeIrrigation(fieldId);
    return this.response.success(data, 'Irrigation optimization complete');
  }
}
