'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Monitor, Smartphone, RefreshCw } from 'lucide-react';

interface HTMLPreviewProps {
  html: string;
}

export function HTMLPreview({ html }: HTMLPreviewProps) {
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [iframeKey, setIframeKey] = useState(0);

  const width = previewMode === 'mobile' ? '375px' : '100%';
  const maxWidth = previewMode === 'mobile' ? '375px' : '800px';

  const refreshPreview = () => {
    setIframeKey(prev => prev + 1);
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-slate-50 via-gray-50 to-slate-50">
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="w-1.5 h-6 bg-gradient-to-b from-purple-500 to-pink-600 rounded-full"></div>
          <h2 className="font-bold text-base bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
            Live Preview
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={previewMode === 'desktop' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setPreviewMode('desktop')}
            type="button"
            className={previewMode === 'desktop' 
              ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 shadow-md transition-all' 
              : 'transition-all hover:scale-105 hover:shadow-md border-slate-200 hover:bg-slate-50'
            }
          >
            <Monitor className="h-4 w-4 mr-1.5" />
            Desktop
          </Button>
          <Button
            variant={previewMode === 'mobile' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setPreviewMode('mobile')}
            type="button"
            className={previewMode === 'mobile' 
              ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 shadow-md transition-all' 
              : 'transition-all hover:scale-105 hover:shadow-md border-slate-200 hover:bg-slate-50'
            }
          >
            <Smartphone className="h-4 w-4 mr-1.5" />
            Mobile
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={refreshPreview}
            type="button"
            className="transition-all hover:scale-105 hover:shadow-md border-slate-200 hover:bg-slate-50 hover:rotate-180"
          >
            <RefreshCw className="h-4 w-4 transition-transform" />
          </Button>
        </div>
      </div>
      <div className="flex-1 overflow-auto p-6 md:p-8 flex justify-center bg-gradient-to-b from-slate-100/50 to-transparent">
        <div
          className="transition-all duration-300 rounded-xl overflow-hidden shadow-2xl"
          style={{
            width,
            maxWidth,
            minHeight: '600px',
            backgroundColor: 'white',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
            margin: '0 auto',
          }}
        >
          <iframe
            key={iframeKey}
            srcDoc={html}
            className="w-full h-full border-0"
            style={{
              minHeight: '600px',
            }}
            title="HTML Preview"
            sandbox="allow-same-origin allow-scripts"
          />
        </div>
      </div>
    </div>
  );
}

