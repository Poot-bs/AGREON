import { Module } from '@nestjs/common';
import { FieldsController } from './fields.controller';
import { FieldsService } from './fields.service';
import { ResponseHelper } from '../../common/utils/response.helper';

@Module({
  controllers: [FieldsController],
  providers: [FieldsService, ResponseHelper],
  exports: [FieldsService],
})
export class FieldsModule {}
