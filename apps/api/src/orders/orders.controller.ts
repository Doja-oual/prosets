import { Controller, Get, Post, Param, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('orders')
@Controller('orders')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class OrdersController {
  constructor(private ordersService: OrdersService) {}

  @Get()
  getUserOrders(@Req() req: any) {
    return this.ordersService.getUserOrders(req.user.id);
  }

  @Post(':assetId')
  createOrder(@Param('assetId') assetId: string, @Req() req: any) {
    return this.ordersService.create(req.user.id, assetId);
  }

  @Get(':id/download')
  getDownloadLink(@Param('id') id: string, @Req() req: any) {
    return this.ordersService.generateDownloadLink(id, req.user.id);
  }

  @Get('seller/revenue')
  getSellerRevenue(@Req() req: any) {
    return this.ordersService.getSellerRevenue(req.user.id);
  }
}
