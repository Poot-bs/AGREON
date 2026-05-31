import { Module } from '@nestjs/common';
import { FarmsController } from './farms.controller';
import { FarmsService } from './farms.service';
import { ResponseHelper } from '../../common/utils/response.helper';

@Module({
  controllers: [FarmsController],
  providers: [FarmsService, ResponseHelper],
  exports: [FarmsService],
})
export class FarmsModule {}
