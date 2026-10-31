import { Body, Controller, Get, HttpCode, HttpStatus, Param, Patch, Post, Query, UseGuards } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBearerAuth } from "@nestjs/swagger";
import {
  ADMIN_CONSOLE_ROLES,
  AuthenticatedUser,
  CurrentUser,
  JwtAuthGuard,
  RequirePlatformRoles,
} from "../auth/jwt-auth.guard";
import { ManufacturersService } from "./manufacturers.service";
import {
  CreateManufacturerApplicationDto,
  RespondToCorrectionsDto,
  TrackManufacturerApplicationDto,
  WithdrawManufacturerApplicationDto,
} from "./dto/create-manufacturers.dto";
import {
  ManufacturerApplicationQueryDto,
  UpdateManufacturerApplicationStatusDto,
  UpdateOnboardingDocumentDto,
} from "./dto/admin-manufacturer-application.dto";

@ApiTags("Manufacturers")
@Controller("manufacturers")
export class ManufacturersController {
  constructor(private readonly service: ManufacturersService) {}

  @Get()
  @ApiOperation({ summary: "Directory of verified manufacturers, brand owners and distributors" })
  @ApiResponse({ status: 200, description: "Verified sellers retrieved successfully" })
  findAll() {
    return this.service.findAll();
  }

  // ---- Public onboarding ----

  @Post("applications")
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: "Submit seller registration (account, business, facility, documents)" })
  @ApiResponse({ status: 201, description: "Application submitted and reference number issued" })
  @ApiResponse({ status: 409, description: "PAN already registered, application in progress, or email in use" })
  createApplication(@Body() dto: CreateManufacturerApplicationDto) {
    return this.service.createApplication(dto);
  }

  @Post("applications/track")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: "Track a seller application by reference and registered email or mobile" })
  @ApiResponse({ status: 200, description: "Application status, documents and timeline" })
  @ApiResponse({ status: 404, description: "No application matches the reference and contact" })
  track(@Body() dto: TrackManufacturerApplicationDto) {
    return this.service.trackApplication(dto);
  }

  @Post("applications/respond")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: "Applicant response to a correction request, with replacement documents" })
  @ApiResponse({ status: 200, description: "Response recorded and application returned to review" })
  respond(@Body() dto: RespondToCorrectionsDto) {
    return this.service.respondToCorrections(dto);
  }

  @Post("applications/withdraw")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: "Applicant withdraws an in-progress application" })
  @ApiResponse({ status: 200, description: "Application withdrawn" })
  withdraw(@Body() dto: WithdrawManufacturerApplicationDto) {
    return this.service.withdrawApplication(dto);
  }

  // ---- Admin verification queue (platform staff only) ----

  @Get("admin/applications")
  @UseGuards(JwtAuthGuard)
  @RequirePlatformRoles(...ADMIN_CONSOLE_ROLES)
  @ApiBearerAuth()
  @ApiOperation({ summary: "Admin seller verification queue with status counts" })
  @ApiResponse({ status: 200, description: "Applications retrieved" })
  findAllAdmin(@Query() query: ManufacturerApplicationQueryDto) {
    return this.service.findAllAdmin(query);
  }

  @Get("admin/applications/:id")
  @UseGuards(JwtAuthGuard)
  @RequirePlatformRoles(...ADMIN_CONSOLE_ROLES)
  @ApiBearerAuth()
  @ApiOperation({ summary: "Admin application dossier with documents and full event history" })
  @ApiParam({ name: "id", description: "Application UUID or reference number" })
  findOneAdmin(@Param("id") id: string) {
    return this.service.findOneAdmin(id);
  }

  @Patch("admin/applications/:id/status")
  @UseGuards(JwtAuthGuard)
  @RequirePlatformRoles(...ADMIN_CONSOLE_ROLES)
  @ApiBearerAuth()
  @ApiOperation({ summary: "Admin decision: start review, request corrections, approve or reject" })
  @ApiParam({ name: "id", description: "Application UUID or reference number" })
  updateStatus(
    @Param("id") id: string,
    @Body() dto: UpdateManufacturerApplicationStatusDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.service.updateStatusAdmin(id, dto, user.id);
  }

  @Patch("admin/applications/:id/documents/:documentId")
  @UseGuards(JwtAuthGuard)
  @RequirePlatformRoles(...ADMIN_CONSOLE_ROLES)
  @ApiBearerAuth()
  @ApiOperation({ summary: "Admin verifies or rejects a single onboarding document" })
  updateDocument(
    @Param("id") id: string,
    @Param("documentId") documentId: string,
    @Body() dto: UpdateOnboardingDocumentDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.service.updateDocumentAdmin(id, documentId, dto, user.id);
  }
}
