import { NextRequest, NextResponse } from 'next/server';
import { S3Client, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const s3Client = new S3Client({
  region: process.env.AWS_REGION || 'us-east-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
  },
});

const BUCKET_NAME = process.env.AWS_S3_BUCKET_NAME || '';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { key, expiresIn = 1209600 } = body; // Default 2 weeks (14 days)

    if (!key) {
      return NextResponse.json(
        { error: 'Key is required' },
        { status: 400 }
      );
    }

    // Extract key from full URL if provided
    let objectKey = key;
    if (key.startsWith('http')) {
      // Extract key from URL like https://bucket.s3.region.amazonaws.com/uploads/file.png
      const urlParts = key.split('.s3.');
      if (urlParts.length > 1) {
        const pathPart = urlParts[1].split('/').slice(1).join('/');
        objectKey = pathPart.split('?')[0]; // Remove query params if any
      } else {
        // Try extracting from bucket name
        const bucketPrefix = `${BUCKET_NAME}/`;
        const keyIndex = key.indexOf(bucketPrefix);
        if (keyIndex !== -1) {
          objectKey = key.substring(keyIndex + bucketPrefix.length).split('?')[0];
        }
      }
    }

    // Create presigned URL for GET request
    const command = new GetObjectCommand({
      Bucket: BUCKET_NAME,
      Key: objectKey,
    });

    // Max expiration is 7 days (604800 seconds) for v4 presigned URLs
    // But we'll use the requested time or 7 days, whichever is less
    const maxExpiration = 604800; // 7 days max
    const expiration = Math.min(expiresIn, maxExpiration);

    const presignedUrl = await getSignedUrl(s3Client, command, { 
      expiresIn: expiration 
    });

    return NextResponse.json({
      url: presignedUrl,
      expiresIn: expiration,
    });
  } catch (error) {
    console.error('Error generating presigned GET URL:', error);
    
    let errorMessage = 'Failed to generate presigned URL';
    if (error instanceof Error) {
      errorMessage = error.message;
    }

    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

