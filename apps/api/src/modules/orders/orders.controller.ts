import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { OrdersService } from "./orders.service";

@ApiTags("Orders")
@Controller("orders")
export class OrdersController {
  constructor(private readonly Service: OrdersService) {}

  @Get()
  @ApiOperation({ summary: "Get all orders records" })
  findAll(): string {
    return this.Service.findAll();
  }
}
