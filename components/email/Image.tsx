'use client';

import React from 'react';
import { ImageComponentProps } from '@/types/component';
import { Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ImageProps {
  component: ImageComponentProps;
  isPreview?: boolean;
  isSelected?: boolean;
  onUpload?: () => void;
}

export function Image({ component, isPreview = false, isSelected = false, onUpload }: ImageProps) {
  const hasImage = !!component.src;
  const fileInputId = `image-upload-canvas-${component.id}`;
  const [imageSrc, setImageSrc] = React.useState(component.src);

  // Generate presigned URL for viewing if it's an S3 URL
  React.useEffect(() => {
    if (component.src && component.src.includes('.s3.') && component.src.includes('amazonaws.com')) {
      // Check if it's already a presigned URL (has query params)
      if (component.src.includes('X-Amz-')) {
        setImageSrc(component.src);
        return;
      }

      // Generate presigned URL for viewing
      fetch('/api/upload/presign-get', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          key: component.src,
          expiresIn: 1209600 // 2 weeks (but will be capped at 7 days by AWS)
        }),
      })
        .then(res => res.json())
        .then(data => {
          if (data.url) {
            setImageSrc(data.url);
          } else {
            setImageSrc(component.src); // Fallback to original
          }
        })
        .catch(err => {
          console.error('Failed to generate presigned URL:', err);
          setImageSrc(component.src); // Fallback to original
        });
    } else {
      setImageSrc(component.src);
    }
  }, [component.src]);

  const handleCanvasUpload = () => {
    if (onUpload) {
      onUpload();
    } else {
      // Fallback: trigger file input in property panel
      const input = document.querySelector(`#image-upload-${component.id}`) as HTMLInputElement;
      if (input) {
        input.click();
      }
    }
  };

  const style: React.CSSProperties = {
    width: component.width ? `${component.width}px` : '100%',
    height: component.height ? component.height > 0 ? `${component.height}px` : 'auto' : 'auto',
    textAlign: component.align || 'left',
    marginLeft: component.margin?.left !== undefined ? `${component.margin.left}%` : undefined,
    marginRight: component.margin?.right !== undefined ? `${component.margin.right}%` : undefined,
    marginTop: component.margin?.top !== undefined ? `${component.margin.top}%` : undefined,
    marginBottom: component.margin?.bottom !== undefined ? `${component.margin.bottom}%` : undefined,
  };

  if (hasImage) {
    return (
      <div
        style={style}
        className={isSelected && !isPreview ? 'ring-2 ring-blue-500' : ''}
      >
        {component.linkUrl ? (
          <a href={component.linkUrl} target="_blank" rel="noopener noreferrer">
            <img
              src={imageSrc}
              alt={component.alt || ''}
              style={{ maxWidth: '100%', height: 'auto', display: 'block' }}
            />
          </a>
        ) : (
          <img
            src={imageSrc}
            alt={component.alt || ''}
            style={{ maxWidth: '100%', height: 'auto', display: 'block' }}
          />
        )}
      </div>
    );
  }

  return (
    <div
      style={style}
      className={`border-2 border-dashed border-gray-300 rounded-lg p-8 flex flex-col items-center justify-center min-h-[200px] ${
        isSelected && !isPreview ? 'ring-2 ring-blue-500' : ''
      }`}
    >
      {!isPreview && (
        <Button onClick={handleCanvasUpload} variant="outline" type="button">
          <Upload className="mr-2 h-4 w-4" />
          Upload Image
        </Button>
      )}
      <p className="mt-2 text-sm text-gray-500">No image uploaded</p>
    </div>
  );
}

