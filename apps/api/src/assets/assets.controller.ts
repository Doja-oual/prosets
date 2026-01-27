import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  UseInterceptors,
  UploadedFiles,
  Req,
} from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiBearerAuth, ApiConsumes } from '@nestjs/swagger';
import { AssetsService } from './assets.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateAssetDto, UpdateAssetDto } from './dto/asset.dto';

@ApiTags('assets')
@Controller('assets')
export class AssetsController {
  constructor(private assetsService: AssetsService) {}

  @Get()
  getAllAssets(
    @Query('category') category?: string,
    @Query('search') search?: string,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 20
  ) {
    return this.assetsService.findAll({ category, search, page, limit });
  }

  @Get(':id')
  getAsset(@Param('id') id: string) {
    return this.assetsService.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'sourceFile', maxCount: 1 },
      { name: 'previewFile', maxCount: 1 },
      { name: 'thumbnail', maxCount: 1 },
    ])
  )
  createAsset(
    @Body() createAssetDto: CreateAssetDto,
    @UploadedFiles()
    files: {
      sourceFile?: Express.Multer.File[];
      previewFile?: Express.Multer.File[];
      thumbnail?: Express.Multer.File[];
    },
    @Req() req: any
  ) {
    return this.assetsService.create(createAssetDto, files, req.user.id);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  updateAsset(
    @Param('id') id: string,
    @Body() updateAssetDto: UpdateAssetDto,
    @Req() req: any
  ) {
    return this.assetsService.update(id, updateAssetDto, req.user.id);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  deleteAsset(@Param('id') id: string, @Req() req: any) {
    return this.assetsService.delete(id, req.user.id);
  }

  @Get('creator/:creatorId')
  getCreatorAssets(@Param('creatorId') creatorId: string) {
    return this.assetsService.findByCreator(creatorId);
  }
}
