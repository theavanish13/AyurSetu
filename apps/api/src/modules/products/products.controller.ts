import { Controller, Get, Post, Param, Query, Patch, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { ProductsService } from './products.service';
import { ProductQueryDto } from './dto/product-query.dto';
import { UpdateProductStatusDto } from './dto/update-product-status.dto';
import { CreateProductDto } from './dto/create-products.dto';

@ApiTags('Products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  @ApiOperation({ summary: 'Browse public Ayurvedic product catalog with filtering and search' })
  @ApiResponse({ status: 200, description: 'Filtered products retrieved successfully' })
  async findAll(@Query() query: ProductQueryDto) {
    return this.productsService.findAll(query);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create and upload new product formulation under specified category' })
  @ApiResponse({ status: 201, description: 'Product created and registered in catalog successfully' })
  async create(@Body() dto: CreateProductDto) {
    return this.productsService.create(dto);
  }

  @Post('admin')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Admin create and upload new product formulation under specified category' })
  @ApiResponse({ status: 201, description: 'Product created and registered in catalog successfully' })
  async createAdmin(@Body() dto: CreateProductDto) {
    return this.productsService.create(dto);
  }

  @Get('admin/catalog')
  @ApiOperation({ summary: 'Admin catalogue listing with statutory moderation statuses' })
  @ApiResponse({ status: 200, description: 'Admin catalogue list retrieved' })
  async findAllAdmin(@Query() query: any) {
    return this.productsService.findAllAdmin(query);
  }

  @Patch('admin/:id/status')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Admin statutory product moderation decision (Publish, Reject, Delist)' })
  @ApiParam({ name: 'id', description: 'Product UUID or slug' })
  @ApiResponse({ status: 200, description: 'Product moderation status updated' })
  async updateStatus(@Param('id') id: string, @Body() dto: UpdateProductStatusDto) {
    return this.productsService.updateStatus(id, dto);
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Get single product detail and compliance dossier by slug' })
  @ApiParam({ name: 'slug', description: 'Product unique slug (e.g. ashwagandha-capsules)' })
  @ApiResponse({ status: 200, description: 'Product details retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Product not found' })
  async findBySlug(@Param('slug') slug: string) {
    return this.productsService.findBySlug(slug);
  }
}
