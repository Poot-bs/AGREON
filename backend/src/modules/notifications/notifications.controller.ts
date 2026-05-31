import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  ParseUUIDPipe,
  Query,
} from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { AuthUser } from '../../common/decorators/auth-user.decorator';
import { AuthenticatedUser } from '../../common/types';
import { ResponseHelper } from '../../common/utils/response.helper';

@Controller('notifications')
export class NotificationsController {
  constructor(
    private notificationsService: NotificationsService,
    private response: ResponseHelper,
  ) {}

  @Get()
  async list(
    @AuthUser() user: AuthenticatedUser,
    @Query('unreadOnly') unreadOnly?: string,
  ) {
    const data = await this.notificationsService.findForUser(
      user.id,
      unreadOnly === 'true',
    );
    return this.response.success(data, 'Notifications retrieved');
  }

  @Patch('read-all')
  async markAllRead(@AuthUser() user: AuthenticatedUser) {
    const data = await this.notificationsService.markAllAsRead(user.id);
    return this.response.success(data, 'All notifications marked as read');
  }

  @Patch(':id/read')
  async markRead(
    @Param('id', ParseUUIDPipe) id: string,
    @AuthUser() user: AuthenticatedUser,
  ) {
    const data = await this.notificationsService.markAsRead(id, user.id);
    return this.response.success(data, 'Notification marked as read');
  }
}
