import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { ResponseHelper } from '../../common/utils/response.helper';

@Module({
  controllers: [UsersController],
  providers: [UsersService, ResponseHelper],
  exports: [UsersService],
})
export class UsersModule {}
