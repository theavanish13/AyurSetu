import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseUUIDPipe, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { DistributorsService } from './distributors.service';
import {
  CatalogueQueryDto,
  CreateWholesaleEnquiryDto,
  CreateWholesaleQuoteDto,
  RespondQuoteDto,
  TrackEnquiryDto,
  UpdateWholesaleEnquiryDto,
  WholesaleEnquiryQueryDto,
} from './dto/distributors.dto';
import {
  ADMIN_CONSOLE_ROLES,
  AuthenticatedUser,
  CurrentUser,
  JwtAuthGuard,
  RequirePlatformRoles,
} from '../auth/jwt-auth.guard';

@ApiTags('Distributors')
@Controller('distributors')
export class DistributorsController {
  constructor(private readonly service: DistributorsService) {}

  @Get('catalogue')
  @ApiOperation({ summary: 'Wholesale catalogue with MOQ and 5x-MOQ indicative prices' })
  @ApiResponse({ status: 200, description: 'Catalogue rows and category list' })
  catalogue(@Query() query: CatalogueQueryDto) {
    return this.service.catalogue(query);
  }

  @Post('enquiries')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Submit a wholesale quote enquiry (no account needed)' })
  @ApiResponse({ status: 201, description: 'Enquiry recorded; reference number returned' })
  createEnquiry(@Body() dto: CreateWholesaleEnquiryDto) {
    return this.service.createEnquiry(dto);
  }

  @Post('enquiries/track')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Look up an enquiry and its quotes with reference number + mobile' })
  track(@Body() dto: TrackEnquiryDto) {
    return this.service.trackEnquiry(dto);
  }

  @Post('quotes/:quoteId/respond')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Accept or decline a supplier quote (buyer)' })
  respond(@Param('quoteId', new ParseUUIDPipe()) quoteId: string, @Body() dto: RespondQuoteDto) {
    return this.service.respondToQuote(quoteId, dto);
  }

  @Post('admin/enquiries/:id/quotes')
  @HttpCode(HttpStatus.CREATED)
  @UseGuards(JwtAuthGuard)
  @RequirePlatformRoles(...ADMIN_CONSOLE_ROLES)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Record a supplier quote against an enquiry' })
  addQuote(@Param('id', new ParseUUIDPipe()) id: string, @Body() dto: CreateWholesaleQuoteDto, @CurrentUser() user: AuthenticatedUser) {
    return this.service.addQuote(id, dto, user.id);
  }

  @Delete('admin/quotes/:quoteId')
  @UseGuards(JwtAuthGuard)
  @RequirePlatformRoles(...ADMIN_CONSOLE_ROLES)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Withdraw a quote the buyer has not responded to' })
  withdrawQuote(@Param('quoteId', new ParseUUIDPipe()) quoteId: string) {
    return this.service.withdrawQuote(quoteId);
  }

  @Get('admin/enquiries')
  @UseGuards(JwtAuthGuard)
  @RequirePlatformRoles(...ADMIN_CONSOLE_ROLES)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Wholesale enquiry inbox with status counts' })
  listEnquiries(@Query() query: WholesaleEnquiryQueryDto) {
    return this.service.listEnquiries(query);
  }

  @Patch('admin/enquiries/:id')
  @UseGuards(JwtAuthGuard)
  @RequirePlatformRoles(...ADMIN_CONSOLE_ROLES)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update enquiry status, notes or assignee' })
  updateEnquiry(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() dto: UpdateWholesaleEnquiryDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.service.updateEnquiry(id, dto, user.id);
  }
}
