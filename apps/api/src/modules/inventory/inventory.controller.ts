import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse } from "@nestjs/swagger";
import { InventoryService } from "./inventory.service";

@ApiTags("Inventory")
@Controller("inventory")
export class InventoryController {
  constructor(private readonly Service: InventoryService) {}

  @Get()
  @ApiOperation({ summary: "Get all inventory records" })
  @ApiResponse({ status: 200, description: "Inventory records retrieved successfully" })
  findAll(): string {
    return this.Service.findAll();
  }
}
