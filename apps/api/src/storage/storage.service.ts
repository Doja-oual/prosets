import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as AWS from 'aws-sdk';

@Injectable()
export class StorageService {
  private s3: AWS.S3;
  private privateBucket: string;
  private publicBucket: string;

  constructor(private configService: ConfigService) {
    this.s3 = new AWS.S3({
      region: this.configService.get('AWS_REGION'),
      accessKeyId: this.configService.get('AWS_ACCESS_KEY_ID'),
      secretAccessKey: this.configService.get('AWS_SECRET_ACCESS_KEY'),
    });
    this.privateBucket = this.configService.get('AWS_S3_BUCKET_PRIVATE');
    this.publicBucket = this.configService.get('AWS_S3_BUCKET_PUBLIC');
  }

  /**
   * Upload a file to private bucket (source files)
   */
  async uploadPrivateFile(file: Express.Multer.File, key: string): Promise<string> {
    const params: AWS.S3.PutObjectRequest = {
      Bucket: this.privateBucket,
      Key: key,
      Body: file.buffer,
      ContentType: file.mimetype,
    };

    await this.s3.upload(params).promise();
    return `s3://${this.privateBucket}/${key}`;
  }

  /**
   * Upload a file to public bucket (previews, thumbnails)
   */
  async uploadPublicFile(file: Express.Multer.File, key: string): Promise<string> {
    const params: AWS.S3.PutObjectRequest = {
      Bucket: this.publicBucket,
      Key: key,
      Body: file.buffer,
      ContentType: file.mimetype,
      ACL: 'public-read',
    };

    await this.s3.upload(params).promise();
    return `https://${this.publicBucket}.s3.${this.configService.get('AWS_REGION')}.amazonaws.com/${key}`;
  }

  /**
   * Generate a presigned URL for temporary download (5 minutes)
   */
  async generatePresignedUrl(s3Url: string): Promise<string> {
    const key = s3Url.replace(`s3://${this.privateBucket}/`, '');
    
    const params = {
      Bucket: this.privateBucket,
      Key: key,
      Expires: 300, // 5 minutes
    };

    return this.s3.getSignedUrl('getObject', params);
  }

  /**
   * Delete a file from S3
   */
  async deleteFile(s3Url: string): Promise<void> {
    const isPrivate = s3Url.includes(this.privateBucket);
    const bucket = isPrivate ? this.privateBucket : this.publicBucket;
    
    let key: string;
    if (s3Url.startsWith('s3://')) {
      key = s3Url.replace(`s3://${bucket}/`, '');
    } else {
      key = s3Url.split('/').pop() || '';
    }

    const params: AWS.S3.DeleteObjectRequest = {
      Bucket: bucket,
      Key: key,
    };

    await this.s3.deleteObject(params).promise();
  }
}
