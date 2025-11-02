import { NextRequest, NextResponse } from 'next/server';
import { renderTemplateToHTML } from '@/lib/email/renderer';
import { EmailTemplate, Component } from '@/types/component';
import beautify from 'js-beautify';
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

// Helper function to extract S3 key from URL
function extractS3Key(url: string): string | null {
  if (!url) return null;
  
  // Match S3 URLs like https://bucket.s3.region.amazonaws.com/uploads/file.png
  const s3Pattern = /^https?:\/\/([^.]+)\.s3(?:[.-]([^.]+))?\.amazonaws\.com\/(.+)$/;
  const match = url.match(s3Pattern);
  
  if (match && match[3]) {
    return match[3].split('?')[0]; // Remove query params
  }
  
  return null;
}

// Recursively find all image components and convert their URLs
async function convertImageUrlsToPresigned(components: Component[]): Promise<void> {
  for (const component of components) {
    if (component.type === 'image') {
      const props = component.props as any;
      if (props.src) {
        const key = extractS3Key(props.src);
        if (key) {
          try {
            const command = new GetObjectCommand({
              Bucket: BUCKET_NAME,
              Key: key,
            });
            
            // Generate presigned URL valid for 14 days (1209600 seconds)
            // Note: AWS S3 presigned URLs max out at 7 days, so we'll use that
            const presignedUrl = await getSignedUrl(s3Client, command, {
              expiresIn: 604800, // 7 days (max allowed)
            });
            
            props.src = presignedUrl;
          } catch (error) {
            console.error(`Failed to generate presigned URL for ${key}:`, error);
            // Keep original URL if presigning fails
          }
        }
      }
    }
    
    // Recursively process children
    if (component.children) {
      await convertImageUrlsToPresigned(component.children);
    }
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const template = body.template as EmailTemplate;

    if (!template) {
      return NextResponse.json(
        { error: 'Template is required' },
        { status: 400 }
      );
    }

    // Convert all S3 image URLs to presigned URLs
    await convertImageUrlsToPresigned(template.components);

    const htmlContent = renderTemplateToHTML(template);
    
    // Format the HTML
    const formattedHTML = beautify.html(htmlContent, {
      indent_size: 2,
      wrap_line_length: 80,
      end_with_newline: true,
    });

    return new NextResponse(formattedHTML, {
      headers: {
        'Content-Type': 'text/html',
        'Content-Disposition': `attachment; filename="${template.name || 'template'}.html"`,
      },
    });
  } catch (error) {
    console.error('Error exporting HTML:', error);
    return NextResponse.json(
      { error: 'Failed to export HTML' },
      { status: 500 }
    );
  }
}

