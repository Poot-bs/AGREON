import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  ParseUUIDPipe,
} from '@nestjs/common';
import { FieldsService } from './fields.service';
import { CreateFieldDto, UpdateFieldDto } from './dto/fields.dto';
import { AuthUser } from '../../common/decorators/auth-user.decorator';
import { AuthenticatedUser } from '../../common/types';
import { ResponseHelper } from '../../common/utils/response.helper';

@Controller('fields')
export class FieldsController {
  constructor(
    private fieldsService: FieldsService,
    private response: ResponseHelper,
  ) {}

  @Post()
  async create(
    @AuthUser() user: AuthenticatedUser,
    @Body() dto: CreateFieldDto,
  ) {
    const field = await this.fieldsService.create(user, dto);
    return this.response.success(field, 'Field created');
  }

  @Get()
  async findAll(
    @AuthUser() user: AuthenticatedUser,
    @Query('farmId', ParseUUIDPipe) farmId: string,
  ) {
    const fields = await this.fieldsService.findAllForFarm(farmId, user);
    return this.response.success(fields, 'Fields retrieved');
  }

  @Get(':id')
  async findOne(
    @Param('id', ParseUUIDPipe) id: string,
    @AuthUser() user: AuthenticatedUser,
  ) {
    const field = await this.fieldsService.findOne(id, user);
    return this.response.success(field, 'Field retrieved');
  }

  @Patch(':id')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @AuthUser() user: AuthenticatedUser,
    @Body() dto: UpdateFieldDto,
  ) {
    const field = await this.fieldsService.update(id, user, dto);
    return this.response.success(field, 'Field updated');
  }

  @Delete(':id')
  async remove(
    @Param('id', ParseUUIDPipe) id: string,
    @AuthUser() user: AuthenticatedUser,
  ) {
    const result = await this.fieldsService.remove(id, user);
    return this.response.success(result, 'Field deleted');
  }
}
