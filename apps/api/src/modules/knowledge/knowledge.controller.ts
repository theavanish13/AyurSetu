import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseUUIDPipe, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { PlatformRole } from '@prisma/client';
import { KnowledgeService } from './knowledge.service';
import {
  AdminKnowledgeQueryDto,
  CreateKnowledgeArticleDto,
  KnowledgeQueryDto,
  UpdateKnowledgeArticleDto,
} from './dto/knowledge.dto';
import {
  ADMIN_CONSOLE_ROLES,
  AuthenticatedUser,
  CurrentUser,
  JwtAuthGuard,
  RequirePlatformRoles,
} from '../auth/jwt-auth.guard';

@ApiTags('Knowledge Hub')
@Controller('knowledge')
export class KnowledgeController {
  constructor(private readonly service: KnowledgeService) {}

  @Get('articles')
  @ApiOperation({ summary: 'List published guides and checklists' })
  list(@Query() query: KnowledgeQueryDto) {
    return this.service.listPublished(query);
  }

  @Get('articles/:slug')
  @ApiOperation({ summary: 'Read a published guide or checklist with related articles' })
  read(@Param('slug') slug: string) {
    return this.service.getPublishedBySlug(slug);
  }

  @Get('admin/articles')
  @UseGuards(JwtAuthGuard)
  @RequirePlatformRoles(...ADMIN_CONSOLE_ROLES)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Admin article list with status counts' })
  listAdmin(@Query() query: AdminKnowledgeQueryDto) {
    return this.service.listAdmin(query);
  }

  @Get('admin/articles/:id')
  @UseGuards(JwtAuthGuard)
  @RequirePlatformRoles(...ADMIN_CONSOLE_ROLES)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Load one article for editing' })
  getAdmin(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.service.getAdmin(id);
  }

  @Post('admin/articles')
  @HttpCode(HttpStatus.CREATED)
  @UseGuards(JwtAuthGuard)
  @RequirePlatformRoles(...ADMIN_CONSOLE_ROLES)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a draft or published article' })
  create(@Body() dto: CreateKnowledgeArticleDto, @CurrentUser() user: AuthenticatedUser) {
    return this.service.create(dto, user.id);
  }

  @Patch('admin/articles/:id')
  @UseGuards(JwtAuthGuard)
  @RequirePlatformRoles(...ADMIN_CONSOLE_ROLES)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Edit an article, or publish / archive it by changing status' })
  update(@Param('id', new ParseUUIDPipe()) id: string, @Body() dto: UpdateKnowledgeArticleDto) {
    return this.service.update(id, dto);
  }

  @Delete('admin/articles/:id')
  @UseGuards(JwtAuthGuard)
  @RequirePlatformRoles(PlatformRole.SUPER_ADMIN, PlatformRole.REGULATORY_ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Permanently delete an article' })
  remove(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.service.remove(id);
  }
}
