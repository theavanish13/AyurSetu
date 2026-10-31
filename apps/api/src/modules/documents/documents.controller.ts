import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse } from "@nestjs/swagger";
import { DocumentsService } from "./documents.service";

@ApiTags("Documents")
@Controller("documents")
export class DocumentsController {
  constructor(private readonly Service: DocumentsService) {}

  @Get()
  @ApiOperation({ summary: "Get all documents records" })
  @ApiResponse({ status: 200, description: "Documents retrieved successfully" })
  findAll(): string {
    return this.Service.findAll();
  }
}
