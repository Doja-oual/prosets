import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { StorageService } from '../storage/storage.service';

@Injectable()
export class OrdersService {
  constructor(
    private prisma: PrismaService,
    private storageService: StorageService
  ) {}

  /**
   * Create a new order
   */
  async create(userId: string, assetId: string) {
    const asset = await this.prisma.asset.findUnique({ where: { id: assetId } });
    if (!asset) {
      throw new NotFoundException('Asset not found');
    }

    return this.prisma.order.create({
      data: {
        userId,
        assetId,
        totalAmount: asset.price,
        status: 'PENDING',
      },
      include: {
        asset: true,
      },
    });
  }

  /**
   * Handle successful payment from Stripe webhook
   */
  async handleSuccessfulPayment(stripeSessionId: string, userId: string, assetId: string) {
    const order = await this.prisma.order.findFirst({
      where: { stripeSessionId },
    });

    if (order) {
      return this.updateOrderStatus(order.id, 'PAID');
    } else {
      // Create new order if webhook arrives first
      const asset = await this.prisma.asset.findUnique({ where: { id: assetId } });
      return this.prisma.order.create({
        data: {
          userId,
          assetId,
          totalAmount: asset.price,
          status: 'PAID',
          stripeSessionId,
        },
      });
    }
  }

  /**
   * Update order status
   */
  async updateOrderStatus(orderId: string, status: string) {
    return this.prisma.order.update({
      where: { id: orderId },
      data: { status: status as any },
    });
  }

  /**
   * Generate download link for paid order
   */
  async generateDownloadLink(orderId: string, userId: string) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: { asset: true },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    if (order.userId !== userId) {
      throw new ForbiddenException('Access denied');
    }

    if (order.status !== 'PAID') {
      throw new ForbiddenException('Order not paid');
    }

    // Generate presigned URL (5 minutes validity)
    const downloadUrl = await this.storageService.generatePresignedUrl(
      order.asset.sourceFileUrl
    );

    // Update order with download info
    await this.prisma.order.update({
      where: { id: orderId },
      data: {
        downloadUrl,
        downloadExpiry: new Date(Date.now() + 5 * 60 * 1000), // 5 minutes
        downloadCount: { increment: 1 },
      },
    });

    return { downloadUrl };
  }

  /**
   * Get user orders
   */
  async getUserOrders(userId: string) {
    return this.prisma.order.findMany({
      where: { userId },
      include: { asset: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  /**
   * Get seller revenue
   */
  async getSellerRevenue(sellerId: string) {
    const orders = await this.prisma.order.findMany({
      where: {
        asset: { creatorId: sellerId },
        status: 'PAID',
      },
      include: { asset: true },
    });

    const totalRevenue = orders.reduce((sum, order) => sum + Number(order.totalAmount), 0);
    return { totalRevenue, orders };
  }
}
