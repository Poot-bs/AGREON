import { Module } from '@nestjs/common';
import { NotificationsController } from './notifications.controller';
import { NotificationsService } from './notifications.service';
import { ResponseHelper } from '../../common/utils/response.helper';

@Module({
  controllers: [NotificationsController],
  providers: [NotificationsService, ResponseHelper],
  exports: [NotificationsService],
})
export class NotificationsModule {}
