import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { InventoryService } from "./inventory.service";

@ApiTags("Inventory")
@Controller("inventory")
export class InventoryController {
  constructor(private readonly Service: InventoryService) {}

  @Get()
  @ApiOperation({ summary: "Get all inventory records" })
  findAll(): string {
    return this.Service.findAll();
  }
}
