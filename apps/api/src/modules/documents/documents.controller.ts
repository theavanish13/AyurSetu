import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { DocumentsService } from "./documents.service";

@ApiTags("Documents")
@Controller("documents")
export class DocumentsController {
  constructor(private readonly Service: DocumentsService) {}

  @Get()
  @ApiOperation({ summary: "Get all documents records" })
  findAll(): string {
    return this.Service.findAll();
  }
}
