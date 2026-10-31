import { Body, Controller, Get, HttpCode, HttpStatus, Param, ParseUUIDPipe, Patch, Post, Query, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { SupportService } from "./support.service";
import { CreateEnquiryDto, EnquiryQueryDto, UpdateEnquiryDto } from "./dto/create-support.dto";
import {
  ADMIN_CONSOLE_ROLES,
  AuthenticatedUser,
  CurrentUser,
  JwtAuthGuard,
  RequirePlatformRoles,
} from "../auth/jwt-auth.guard";

@ApiTags("Support")
@Controller("support")
export class SupportController {
  constructor(private readonly service: SupportService) {}

  @Post("enquiries")
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: "Submit a Contact Us enquiry" })
  @ApiResponse({ status: 201, description: "Enquiry recorded and acknowledgement sent" })
  createEnquiry(@Body() dto: CreateEnquiryDto) {
    return this.service.createEnquiry(dto);
  }

  @Get("admin/enquiries")
  @UseGuards(JwtAuthGuard)
  @RequirePlatformRoles(...ADMIN_CONSOLE_ROLES)
  @ApiBearerAuth()
  @ApiOperation({ summary: "Admin enquiry inbox with status counts" })
  findAllAdmin(@Query() query: EnquiryQueryDto) {
    return this.service.findAllAdmin(query);
  }

  @Patch("admin/enquiries/:id")
  @UseGuards(JwtAuthGuard)
  @RequirePlatformRoles(...ADMIN_CONSOLE_ROLES)
  @ApiBearerAuth()
  @ApiOperation({ summary: "Update enquiry status, notes or assignee" })
  updateEnquiry(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() dto: UpdateEnquiryDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.service.updateEnquiry(id, dto, user.id);
  }
}
