'use client';

import { ImageComponentProps } from '@/types/component';
import { useBuilderStore } from '@/stores/builder-store';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Upload, AlignLeft, AlignCenter, AlignRight } from 'lucide-react';
import { useState } from 'react';

interface ImagePropertyEditorProps {
  component: ImageComponentProps;
  componentId: string;
}

export function ImagePropertyEditor({ component, componentId }: ImagePropertyEditorProps) {
  const updateComponent = useBuilderStore((state) => state.updateComponent);
  const [uploading, setUploading] = useState(false);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      // Convert file to base64 or FormData for upload through API
      const formData = new FormData();
      formData.append('file', file);

      // Upload through Next.js API route (avoids CORS issues)
      const uploadResponse = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!uploadResponse.ok) {
        const errorData = await uploadResponse.json().catch(() => ({}));
        throw new Error(errorData.error || `Upload failed: ${uploadResponse.status} ${uploadResponse.statusText}`);
      }

      const { url, key } = await uploadResponse.json();
      console.log('Upload successful:', { url, key });
      
      updateComponent(componentId, { src: url } as any);
    } catch (error) {
      console.error('Upload failed:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      alert(`Failed to upload image: ${errorMessage}\n\nMake sure:\n1. AWS credentials are set in .env.local\n2. S3 bucket name is correct\n3. Server is running and API route is accessible`);
    } finally {
      setUploading(false);
      // Reset file input
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <Label>Image URL</Label>
        <Input
          value={component.src || ''}
          onChange={(e) => updateComponent(componentId, { src: e.target.value } as any)}
          placeholder="https://..."
        />
      </div>
      <div>
        <Label>Alt Text</Label>
        <Input
          value={component.alt || ''}
          onChange={(e) => updateComponent(componentId, { alt: e.target.value } as any)}
          placeholder="Image description"
        />
      </div>
      <div>
        <Label>Upload Image</Label>
        <Input
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          disabled={uploading}
          className="w-full mb-2 cursor-pointer"
        />
        <p className="text-xs text-gray-500">
          {uploading ? 'Uploading...' : 'Select an image file to upload'}
        </p>
        {!process.env.NEXT_PUBLIC_S3_BUCKET_NAME && (
          <p className="text-xs text-red-500 mt-1">
            ⚠️ S3 not configured. Set NEXT_PUBLIC_S3_BUCKET_NAME in .env.local
          </p>
        )}
      </div>
      <div>
        <Label>Link URL (optional)</Label>
        <Input
          value={component.linkUrl || ''}
          onChange={(e) => updateComponent(componentId, { linkUrl: e.target.value } as any)}
          placeholder="https://..."
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label>Width (px)</Label>
          <Input
            type="number"
            value={component.width || ''}
            onChange={(e) =>
              updateComponent(componentId, { width: parseInt(e.target.value) || undefined } as any)
            }
          />
        </div>
        <div>
          <Label>Height (px)</Label>
          <Input
            type="number"
            value={component.height || ''}
            onChange={(e) =>
              updateComponent(componentId, { height: parseInt(e.target.value) || undefined } as any)
            }
          />
        </div>
      </div>
      <div>
        <Label>Alignment</Label>
        <div className="flex gap-2 mt-2">
          <Button
            variant={component.align === 'left' ? 'default' : 'outline'}
            size="sm"
            onClick={() => updateComponent(componentId, { align: 'left' } as any)}
            className="flex-1"
            type="button"
          >
            <AlignLeft className="h-4 w-4 mr-1" />
            Left
          </Button>
          <Button
            variant={component.align === 'center' ? 'default' : 'outline'}
            size="sm"
            onClick={() => updateComponent(componentId, { align: 'center' } as any)}
            className="flex-1"
            type="button"
          >
            <AlignCenter className="h-4 w-4 mr-1" />
            Center
          </Button>
          <Button
            variant={component.align === 'right' ? 'default' : 'outline'}
            size="sm"
            onClick={() => updateComponent(componentId, { align: 'right' } as any)}
            className="flex-1"
            type="button"
          >
            <AlignRight className="h-4 w-4 mr-1" />
            Right
          </Button>
        </div>
      </div>
      <div>
        <Label>Position (Margin)</Label>
        <div className="grid grid-cols-2 gap-2 mt-2">
          <div>
            <Label className="text-xs text-gray-500">Left (%)</Label>
            <Input
              type="number"
              placeholder="0"
              value={component.margin?.left || ''}
              onChange={(e) => {
                const margin = component.margin || {};
                updateComponent(componentId, {
                  margin: { ...margin, left: parseFloat(e.target.value) || 0 },
                } as any);
              }}
              className="h-8"
            />
          </div>
          <div>
            <Label className="text-xs text-gray-500">Right (%)</Label>
            <Input
              type="number"
              placeholder="0"
              value={component.margin?.right || ''}
              onChange={(e) => {
                const margin = component.margin || {};
                updateComponent(componentId, {
                  margin: { ...margin, right: parseFloat(e.target.value) || 0 },
                } as any);
              }}
              className="h-8"
            />
          </div>
          <div>
            <Label className="text-xs text-gray-500">Top (%)</Label>
            <Input
              type="number"
              placeholder="0"
              value={component.margin?.top || ''}
              onChange={(e) => {
                const margin = component.margin || {};
                updateComponent(componentId, {
                  margin: { ...margin, top: parseFloat(e.target.value) || 0 },
                } as any);
              }}
              className="h-8"
            />
          </div>
          <div>
            <Label className="text-xs text-gray-500">Bottom (%)</Label>
            <Input
              type="number"
              placeholder="0"
              value={component.margin?.bottom || ''}
              onChange={(e) => {
                const margin = component.margin || {};
                updateComponent(componentId, {
                  margin: { ...margin, bottom: parseFloat(e.target.value) || 0 },
                } as any);
              }}
              className="h-8"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

