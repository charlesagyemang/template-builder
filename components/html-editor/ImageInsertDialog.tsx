'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Upload, Image as ImageIcon } from 'lucide-react';

interface ImageInfo {
  index: number;
  src: string;
  alt: string;
  fullTag: string;
  position: number; // character position in HTML
}

interface ImageInsertDialogProps {
  html: string;
  onInsert: (url: string, replaceIndex?: number) => void;
  onClose: () => void;
}

function isSocialMediaIcon(alt: string, src: string): boolean {
  const altLower = alt.toLowerCase();
  const srcLower = src.toLowerCase();
  
  // Check alt text for social media names
  const socialMediaKeywords = ['instagram', 'linkedin', 'twitter', 'x', 'youtube'];
  const hasSocialKeyword = socialMediaKeywords.some(keyword => 
    altLower.includes(keyword)
  );
  
  // Check src URL for common social media icon patterns
  const socialMediaPatterns = [
    /instagram/i,
    /linkedin/i,
    /twitter/i,
    /\/x\./i, // matches /x.png or /x.jpg etc
    /youtube/i,
    /mlcdn\.com.*\/(instagram|linkedin|x|twitter|youtube)/i, // Common CDN patterns
  ];
  const hasSocialPattern = socialMediaPatterns.some(pattern => 
    pattern.test(srcLower)
  );
  
  return hasSocialKeyword || hasSocialPattern;
}

function parseImagesFromHTML(html: string): ImageInfo[] {
  const images: ImageInfo[] = [];
  const imgRegex = /<img[^>]*>/gi;
  let match;
  let index = 0;

  while ((match = imgRegex.exec(html)) !== null) {
    const fullTag = match[0];
    const srcMatch = fullTag.match(/src=["']([^"']+)["']/i);
    const altMatch = fullTag.match(/alt=["']([^"']*)["']/i);
    
    const src = srcMatch ? srcMatch[1] : '';
    const alt = altMatch ? altMatch[1] : '';
    
    // Skip social media icons
    if (isSocialMediaIcon(alt, src)) {
      continue;
    }
    
    images.push({
      index,
      src,
      alt,
      fullTag,
      position: match.index || 0,
    });
    index++;
  }

  return images;
}

export function ImageInsertDialog({ html, onInsert, onClose }: ImageInsertDialogProps) {
  const [uploading, setUploading] = useState(false);
  const [selectedAction, setSelectedAction] = useState<number | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  
  const images = parseImagesFromHTML(html);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', selectedFile);

      const uploadResponse = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!uploadResponse.ok) {
        const errorData = await uploadResponse.json().catch(() => ({}));
        throw new Error(errorData.error || `Upload failed: ${uploadResponse.status}`);
      }

      const { url, expiresAt } = await uploadResponse.json();
      
      // Replace selected image
      if (selectedAction !== null) {
        onInsert(url, selectedAction);
      }

      // Copy URL to clipboard
      await navigator.clipboard.writeText(url);
      
      // Show expiration info
      if (expiresAt) {
        const expiresDate = new Date(expiresAt);
        const daysValid = Math.ceil((expiresDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
        alert(`Image uploaded! URL copied to clipboard.\n\nPresigned URL valid for ${daysValid} days (until ${expiresDate.toLocaleDateString()})`);
      }

      onClose();
    } catch (error) {
      console.error('Upload failed:', error);
      alert(`Failed to upload image: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setUploading(false);
      setSelectedFile(null);
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[550px] border-0 shadow-2xl bg-white/95 backdrop-blur-xl">
        <DialogHeader className="pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full"></div>
            <DialogTitle className="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
              Replace Image
            </DialogTitle>
          </div>
          <DialogDescription className="text-sm text-slate-600 mt-1">
            Choose an image to replace with your uploaded file
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 py-6">
          {/* Select Image to Replace */}
          {images.length === 0 ? (
            <div className="text-center py-12 text-slate-500 bg-slate-50 rounded-xl border-2 border-dashed border-slate-200">
              <ImageIcon className="h-12 w-12 mx-auto mb-3 text-slate-400" />
              <p className="font-medium">No replaceable images found</p>
            </div>
          ) : (
            <div>
              <Label className="text-sm font-semibold text-slate-700 mb-3 block">Select image to replace:</Label>
              <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
                {images.map((img, idx) => (
                  <label
                    key={idx}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                      selectedAction === idx
                        ? 'border-blue-500 bg-blue-50/50 shadow-md scale-[1.02]'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/50 hover:shadow-sm'
                    }`}
                  >
                    <div className="relative">
                      <input
                        type="radio"
                        name="action"
                        value={idx}
                        checked={selectedAction === idx}
                        onChange={() => setSelectedAction(idx)}
                        className="w-4 h-4 accent-blue-600"
                      />
                    </div>
                    <div className="p-2 rounded-lg bg-gradient-to-br from-blue-50 to-purple-50">
                      <ImageIcon className={`h-5 w-5 ${selectedAction === idx ? 'text-blue-600' : 'text-slate-500'}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-slate-900 truncate">
                        {img.alt || 'Image ' + (idx + 1)}
                      </div>
                      <div className="text-xs text-slate-500 truncate mt-0.5 font-mono">
                        {img.src.substring(0, 45)}...
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* File Input */}
          <div className="space-y-2">
            <Label className="text-sm font-semibold text-slate-700">Select Image File</Label>
            <div className="relative">
              <Input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                disabled={uploading}
                className="border-2 border-slate-200 hover:border-slate-300 focus:border-blue-500 transition-colors rounded-lg py-2.5"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <Button 
              variant="outline" 
              onClick={onClose} 
              disabled={uploading}
              className="px-5 border-slate-200 hover:bg-slate-50 transition-all hover:scale-105"
            >
              Cancel
            </Button>
            <Button
              onClick={handleUpload}
              disabled={!selectedFile || uploading || selectedAction === null || images.length === 0}
              className="px-5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 shadow-lg hover:shadow-xl transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Upload className="h-4 w-4 mr-2" />
              {uploading ? 'Uploading...' : 'Upload & Replace'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

