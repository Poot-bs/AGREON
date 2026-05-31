import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Query,
  ParseUUIDPipe,
} from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { UsersService } from './users.service';
import { UpdateProfileDto, UpdateRoleDto } from './dto/users.dto';
import { AuthUser } from '../../common/decorators/auth-user.decorator';
import { Roles } from '../../common/decorators/auth.decorators';
import { AuthenticatedUser } from '../../common/types';
import { ResponseHelper } from '../../common/utils/response.helper';

@Controller('users')
export class UsersController {
  constructor(
    private usersService: UsersService,
    private response: ResponseHelper,
  ) {}

  @Get('me')
  async getProfile(@AuthUser() user: AuthenticatedUser) {
    const profile = await this.usersService.findById(user.id);
    return this.response.success(profile, 'Profile retrieved');
  }

  @Patch('me')
  async updateProfile(
    @AuthUser() user: AuthenticatedUser,
    @Body() dto: UpdateProfileDto,
  ) {
    const updated = await this.usersService.updateProfile(user.id, dto);
    return this.response.success(updated, 'Profile updated');
  }

  @Get()
  @Roles(UserRole.ADMIN)
  async listUsers(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const result = await this.usersService.findAll(
      page ? parseInt(page, 10) : 1,
      limit ? parseInt(limit, 10) : 20,
    );
    return this.response.success(result, 'Users retrieved');
  }

  @Patch(':id/role')
  @Roles(UserRole.ADMIN)
  async updateRole(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateRoleDto,
  ) {
    const updated = await this.usersService.updateRole(id, dto.role);
    return this.response.success(updated, 'Role updated');
  }
}
