import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PaymentsService } from './payments.service';

@ApiTags('Payments & Escrow')
@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all payment and escrow records' })
  @ApiResponse({ status: 200, description: 'Payments and escrow records retrieved successfully' })
  findAll(): string {
    return this.paymentsService.findAll();
  }
}

