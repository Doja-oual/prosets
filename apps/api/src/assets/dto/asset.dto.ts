import { IsString, IsNumber, IsEnum, IsOptional, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum AssetCategory {
  MODEL_3D = 'MODEL_3D',
  CODE_SNIPPET = 'CODE_SNIPPET',
  NOTION_TEMPLATE = 'NOTION_TEMPLATE',
  OTHER = 'OTHER',
}

export class CreateAssetDto {
  @ApiProperty()
  @IsString()
  title: string;

  @ApiProperty()
  @IsString()
  description: string;

  @ApiProperty()
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty({ enum: AssetCategory })
  @IsEnum(AssetCategory)
  category: AssetCategory;

  @ApiProperty({ type: 'string', format: 'binary', required: true })
  sourceFile: any;

  @ApiProperty({ type: 'string', format: 'binary', required: true })
  previewFile: any;

  @ApiProperty({ type: 'string', format: 'binary', required: false })
  @IsOptional()
  thumbnail?: any;
}

export class UpdateAssetDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  @Min(0)
  price?: number;

  @ApiProperty({ enum: AssetCategory, required: false })
  @IsOptional()
  @IsEnum(AssetCategory)
  category?: AssetCategory;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  status?: string;
}
