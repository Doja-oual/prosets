import { Controller, Post, Body, Headers, RawBodyRequest, Req, HttpCode } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Request } from 'express';
import { PaymentsService } from './payments.service';
import { OrdersService } from '../orders/orders.service';

@ApiTags('payments')
@Controller('payments')
export class PaymentsController {
  constructor(
    private paymentsService: PaymentsService,
    private ordersService: OrdersService
  ) {}

  @Post('webhook')
  @HttpCode(200)
  async handleWebhook(
    @Headers('stripe-signature') signature: string,
    @Req() request: RawBodyRequest<Request>
  ) {
    const event = this.paymentsService.constructEvent(request.rawBody, signature);

    switch (event.type) {
      case 'checkout.session.completed':
        const session = event.data.object as any;
        await this.ordersService.handleSuccessfulPayment(
          session.id,
          session.metadata.userId,
          session.metadata.assetId
        );
        break;

      case 'payment_intent.payment_failed':
        // Handle failed payment
        break;

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return { received: true };
  }
}
