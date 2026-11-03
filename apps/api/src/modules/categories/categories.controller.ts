import { Body, Controller, Get, HttpCode, HttpStatus, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBearerAuth } from '@nestjs/swagger';
import { CategoriesService } from './categories.service';
import { CreateCategoriesDto, UpdateCategoriesDto } from './dto/create-categories.dto';
import { ADMIN_CONSOLE_ROLES, JwtAuthGuard, RequirePlatformRoles } from '../auth/jwt-auth.guard';

@ApiTags('Categories')
@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Get()
  @ApiOperation({ summary: 'Get all active marketplace categories with product counts' })
  @ApiResponse({ status: 200, description: 'Active categories retrieved successfully' })
  async findAll() {
    return this.categoriesService.findAll();
  }

  @Get('admin/all')
  @UseGuards(JwtAuthGuard)
  @RequirePlatformRoles(...ADMIN_CONSOLE_ROLES)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Admin: all categories (including inactive) with product counts' })
  listAdmin() {
    return this.categoriesService.listAdmin();
  }

  @Post('admin')
  @HttpCode(HttpStatus.CREATED)
  @UseGuards(JwtAuthGuard)
  @RequirePlatformRoles(...ADMIN_CONSOLE_ROLES)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Admin: create a category or subcategory' })
  @ApiResponse({ status: 409, description: 'Slug already in use' })
  create(@Body() dto: CreateCategoriesDto) {
    return this.categoriesService.create(dto);
  }

  @Patch('admin/:id')
  @UseGuards(JwtAuthGuard)
  @RequirePlatformRoles(...ADMIN_CONSOLE_ROLES)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Admin: edit a category, or activate / deactivate it' })
  update(@Param('id') id: string, @Body() dto: UpdateCategoriesDto) {
    return this.categoriesService.update(id, dto);
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Get category details and subcategories by slug' })
  @ApiParam({ name: 'slug', description: 'Category unique slug (e.g. herbal-supplements)' })
  @ApiResponse({ status: 200, description: 'Category details retrieved' })
  @ApiResponse({ status: 404, description: 'Category not found' })
  async findBySlug(@Param('slug') slug: string) {
    return this.categoriesService.findBySlug(slug);
  }
}
