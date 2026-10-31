import { Controller, Get, Post, Param, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { RegulatoryService } from './regulatory.service';
import { CreateRegulatoryApplicationDto, ClassifyProductDto } from './dto/create-regulatory.dto';

@ApiTags('Regulatory')
@Controller('regulatory')
export class RegulatoryController {
  constructor(private readonly service: RegulatoryService) {}

  @Get()
  @ApiOperation({ summary: 'Get all regulatory records' })
  @ApiResponse({ status: 200, description: 'Regulatory records retrieved successfully' })
  findAll(): string {
    return this.service.findAll();
  }

  @Get('services')
  @ApiOperation({ summary: 'Get all active AYUSH regulatory services and starting fees' })
  @ApiResponse({ status: 200, description: 'List of regulatory consultancy services' })
  async getServices() {
    return this.service.findAllServices();
  }

  @Get('services/:slug')
  @ApiOperation({ summary: 'Get single regulatory service monograph by slug or ID' })
  @ApiParam({ name: 'slug', description: 'Service slug (e.g. manufacturing-licence) or ID' })
  @ApiResponse({ status: 200, description: 'Regulatory service detail' })
  @ApiResponse({ status: 404, description: 'Service not found' })
  async getServiceBySlug(@Param('slug') slug: string) {
    return this.service.findServiceBySlug(slug);
  }

  @Post('applications')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Submit intake consultation application for AYUSH licensing' })
  @ApiResponse({ status: 201, description: 'Application registered and regulatory case initiated' })
  async createApplication(@Body() dto: CreateRegulatoryApplicationDto) {
    return this.service.createApplication(dto);
  }

  @Get('cases/track/:identifier')
  @ApiOperation({ summary: 'Track regulatory licensing case progression by case number or application ID' })
  @ApiParam({ name: 'identifier', description: 'Case Number (e.g. AS-REG-2026-0312)' })
  @ApiResponse({ status: 200, description: 'Case tracking milestone details' })
  async trackCase(@Param('identifier') identifier: string) {
    return this.service.trackCase(identifier);
  }

  @Post('classify')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Free statutory classification checker algorithm' })
  @ApiResponse({ status: 200, description: 'Indicative classification category and framework' })
  classify(@Body() dto: ClassifyProductDto) {
    return this.service.classifyProduct(dto);
  }
}
