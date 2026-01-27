import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { StorageService } from '../storage/storage.service';
import { CreateAssetDto, UpdateAssetDto } from './dto/asset.dto';

@Injectable()
export class AssetsService {
  constructor(
    private prisma: PrismaService,
    private storageService: StorageService
  ) {}

  /**
   * Find all assets with filters and pagination
   */
  async findAll(filters: {
    category?: string;
    search?: string;
    page?: number;
    limit?: number;
  }) {
    const { category, search, page = 1, limit = 20 } = filters;
    const skip = (page - 1) * limit;

    const where: any = { status: 'ACTIVE' };

    if (category) {
      where.category = category;
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [assets, total] = await Promise.all([
      this.prisma.asset.findMany({
        where,
        skip,
        take: limit,
        include: {
          creator: {
            select: { id: true, name: true, avatar: true },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.asset.count({ where }),
    ]);

    return {
      data: assets,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  /**
   * Find one asset by ID
   */
  async findOne(id: string) {
    const asset = await this.prisma.asset.findUnique({
      where: { id },
      include: {
        creator: {
          select: { id: true, name: true, avatar: true },
        },
      },
    });

    if (!asset) {
      throw new NotFoundException('Asset not found');
    }

    return asset;
  }

  /**
   * Create new asset with file uploads
   */
  async create(
    dto: CreateAssetDto,
    files: {
      sourceFile?: Express.Multer.File[];
      previewFile?: Express.Multer.File[];
      thumbnail?: Express.Multer.File[];
    },
    creatorId: string
  ) {
    // Upload files to S3
    const sourceFile = files.sourceFile?.[0];
    const previewFile = files.previewFile?.[0];
    const thumbnail = files.thumbnail?.[0];

    if (!sourceFile || !previewFile) {
      throw new Error('Source file and preview file are required');
    }

    const timestamp = Date.now();
    const sourceFileUrl = await this.storageService.uploadPrivateFile(
      sourceFile,
      `assets/${creatorId}/${timestamp}-source-${sourceFile.originalname}`
    );

    const previewFileUrl = await this.storageService.uploadPublicFile(
      previewFile,
      `previews/${creatorId}/${timestamp}-${previewFile.originalname}`
    );

    let thumbnailUrl: string | undefined;
    if (thumbnail) {
      thumbnailUrl = await this.storageService.uploadPublicFile(
        thumbnail,
        `thumbnails/${creatorId}/${timestamp}-${thumbnail.originalname}`
      );
    }

    // Create asset in database
    return this.prisma.asset.create({
      data: {
        ...dto,
        price: Number(dto.price),
        sourceFileUrl,
        previewFileUrl,
        thumbnailUrl,
        fileSize: sourceFile.size,
        fileType: sourceFile.mimetype,
        creatorId,
      },
      include: {
        creator: {
          select: { id: true, name: true, avatar: true },
        },
      },
    });
  }

  /**
   * Update asset
   */
  async update(id: string, dto: UpdateAssetDto, userId: string) {
    const asset = await this.prisma.asset.findUnique({ where: { id } });

    if (!asset) {
      throw new NotFoundException('Asset not found');
    }

    if (asset.creatorId !== userId) {
      throw new ForbiddenException('You can only update your own assets');
    }

    return this.prisma.asset.update({
      where: { id },
      data: {
        ...dto,
        price: dto.price ? Number(dto.price) : undefined,
      },
    });
  }

  /**
   * Delete asset
   */
  async delete(id: string, userId: string) {
    const asset = await this.prisma.asset.findUnique({ where: { id } });

    if (!asset) {
      throw new NotFoundException('Asset not found');
    }

    if (asset.creatorId !== userId) {
      throw new ForbiddenException('You can only delete your own assets');
    }

    // Delete files from S3
    await Promise.all([
      this.storageService.deleteFile(asset.sourceFileUrl),
      this.storageService.deleteFile(asset.previewFileUrl),
      asset.thumbnailUrl && this.storageService.deleteFile(asset.thumbnailUrl),
    ]);

    // Delete from database
    await this.prisma.asset.delete({ where: { id } });

    return { message: 'Asset deleted successfully' };
  }

  /**
   * Find assets by creator
   */
  async findByCreator(creatorId: string) {
    return this.prisma.asset.findMany({
      where: { creatorId },
      include: {
        creator: {
          select: { id: true, name: true, avatar: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}
