'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Upload } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface ImageUploadButtonProps {
  onUploadComplete: (url: string) => void;
}

export function ImageUploadButton({ onUploadComplete }: ImageUploadButtonProps) {
  const [uploading, setUploading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const uploadResponse = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!uploadResponse.ok) {
        const errorData = await uploadResponse.json().catch(() => ({}));
        throw new Error(errorData.error || `Upload failed: ${uploadResponse.status}`);
      }

      const { url, expiresAt } = await uploadResponse.json();
      
      // Copy URL to clipboard
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      
      // Show expiration info
      if (expiresAt) {
        const expiresDate = new Date(expiresAt);
        const daysValid = Math.ceil((expiresDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
        alert(`Image uploaded! URL copied to clipboard.\n\nPresigned URL valid for ${daysValid} days (until ${expiresDate.toLocaleDateString()})`);
      }
      
      onUploadComplete(url);
    } catch (error) {
      console.error('Upload failed:', error);
      alert(`Failed to upload image: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="flex items-center gap-2">
      <Input
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        disabled={uploading}
        className="hidden"
        id="html-editor-image-upload"
      />
      <Button
        variant="outline"
        size="sm"
        onClick={() => document.getElementById('html-editor-image-upload')?.click()}
        disabled={uploading}
        type="button"
      >
        <Upload className="h-4 w-4 mr-2" />
        {uploading ? 'Uploading...' : 'Upload Image'}
      </Button>
      {copied && (
        <span className="text-xs text-green-600">✓ URL copied to clipboard!</span>
      )}
    </div>
  );
}

