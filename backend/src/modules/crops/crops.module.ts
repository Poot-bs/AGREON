import { Module } from '@nestjs/common';
import { CropsController } from './crops.controller';
import { CropsService } from './crops.service';
import { ResponseHelper } from '../../common/utils/response.helper';

@Module({
  controllers: [CropsController],
  providers: [CropsService, ResponseHelper],
  exports: [CropsService],
})
export class CropsModule {}
