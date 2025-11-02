import { NextRequest, NextResponse } from 'next/server';
import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { v4 as uuidv4 } from 'uuid';

const s3Client = new S3Client({
  region: process.env.AWS_REGION || 'us-east-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
  },
});

const BUCKET_NAME = process.env.AWS_S3_BUCKET_NAME || '';
const BUCKET_REGION = process.env.AWS_REGION || 'us-east-1';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    // Generate unique key for the file
    const extension = file.name.split('.').pop() || 'bin';
    const key = `uploads/${uuidv4()}.${extension}`;

    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Upload to S3
    const putCommand = new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
      Body: buffer,
      ContentType: file.type,
    });

    await s3Client.send(putCommand);

    // Generate presigned GET URL (valid for 7 days - AWS maximum)
    const getCommand = new GetObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
    });

    // Maximum expiration is 7 days (604800 seconds) for AWS S3 presigned URLs
    const presignedUrl = await getSignedUrl(s3Client, getCommand, {
      expiresIn: 604800, // 7 days (maximum allowed by AWS)
    });

    return NextResponse.json({
      url: presignedUrl,
      key,
      expiresIn: 604800, // 7 days in seconds
      expiresAt: new Date(Date.now() + 604800 * 1000).toISOString(),
    });
  } catch (error) {
    console.error('Error uploading to S3:', error);
    
    // Provide more detailed error information
    let errorMessage = 'Failed to upload file to S3';
    if (error instanceof Error) {
      errorMessage = error.message;
    }

    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

