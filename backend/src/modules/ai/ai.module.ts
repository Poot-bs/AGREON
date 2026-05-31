import { Module } from '@nestjs/common';
import { AIController } from './ai.controller';
import { AIService } from './ai.service';
import { ResponseHelper } from '../../common/utils/response.helper';

@Module({
  controllers: [AIController],
  providers: [AIService, ResponseHelper],
  exports: [AIService],
})
export class AIModule {}
