import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  ParseUUIDPipe,
} from '@nestjs/common';
import { IrrigationRulesService } from './irrigation-rules.service';
import { CreateIrrigationRuleDto, UpdateIrrigationRuleDto } from './irrigation-rules.dto';
import { AuthUser } from '../../common/decorators/auth-user.decorator';
import { AuthenticatedUser } from '../../common/types';
import { ResponseHelper } from '../../common/utils/response.helper';

@Controller('irrigation-rules')
export class IrrigationRulesController {
  constructor(
    private rulesService: IrrigationRulesService,
    private response: ResponseHelper,
  ) {}

  @Get()
  async findAll(
    @AuthUser() user: AuthenticatedUser,
    @Query('fieldId', ParseUUIDPipe) fieldId: string,
  ) {
    const rules = await this.rulesService.findAllForField(fieldId, user);
    return this.response.success(rules, 'Irrigation rules retrieved');
  }

  @Post()
  async create(
    @AuthUser() user: AuthenticatedUser,
    @Body() dto: CreateIrrigationRuleDto,
  ) {
    const rule = await this.rulesService.create(user, dto);
    return this.response.success(rule, 'Irrigation rule created');
  }

  @Patch(':id')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @AuthUser() user: AuthenticatedUser,
    @Body() dto: UpdateIrrigationRuleDto,
  ) {
    const rule = await this.rulesService.update(id, user, dto);
    return this.response.success(rule, 'Irrigation rule updated');
  }

  @Patch(':id/toggle')
  async toggle(
    @Param('id', ParseUUIDPipe) id: string,
    @AuthUser() user: AuthenticatedUser,
    @Body('enabled') enabled: boolean,
  ) {
    const rule = await this.rulesService.toggle(id, user, enabled);
    return this.response.success(rule, 'Irrigation rule updated');
  }
}
