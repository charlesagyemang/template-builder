'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Link, MousePointerClick } from 'lucide-react';

interface URLItem {
  index: number;
  type: 'link' | 'button';
  url: string;
  label: string;
  fullTag: string;
  position: number;
}

interface URLEditorDialogProps {
  html: string;
  onUpdate: (type: 'link' | 'button', index: number, newUrl: string) => void;
  onClose: () => void;
}

function parseURLsFromHTML(html: string): URLItem[] {
  const items: URLItem[] = [];
  let index = 0;

  // Find all href attributes using a global regex
  const hrefRegex = /\bhref\s*=\s*["']([^"']+)["']/gi;
  let hrefMatch;
  const hrefMatches: Array<{ url: string; position: number; match: RegExpExecArray }> = [];
  
  // Collect all href matches first
  while ((hrefMatch = hrefRegex.exec(html)) !== null) {
    hrefMatches.push({
      url: hrefMatch[1],
      position: hrefMatch.index,
      match: hrefMatch
    });
  }
  
  // Process each href match
  for (const hrefData of hrefMatches) {
    const hrefPos = hrefData.position;
    const hrefUrl = hrefData.url;
    
    // Find the opening tag by looking backwards from href
    let tagStart = hrefPos;
    while (tagStart >= 0 && html[tagStart] !== '<') {
      tagStart--;
    }
    
    if (tagStart < 0) continue;
    
    // Find the closing > of the opening tag
    // Need to handle quotes - don't count > if we're inside quotes
    let tagEnd = tagStart + 1;
    let inQuotes = false;
    let quoteChar = null;
    
    while (tagEnd < html.length) {
      const char = html[tagEnd];
      
      if (!inQuotes && (char === '"' || char === "'")) {
        inQuotes = true;
        quoteChar = char;
      } else if (inQuotes && char === quoteChar) {
        inQuotes = false;
        quoteChar = null;
      } else if (!inQuotes && char === '>') {
        tagEnd++; // Include the >
        break;
      }
      tagEnd++;
    }
    
    if (tagEnd >= html.length) continue;
    
    const tagOpen = html.substring(tagStart, tagEnd);
    
    // Determine tag name
    const tagNameMatch = tagOpen.match(/<(\w+)/i);
    if (!tagNameMatch) continue;
    
    const tagName = tagNameMatch[1].toLowerCase();
    
    // For self-closing tags, use the tag itself
    // For other tags, find the closing tag
    let fullTag = tagOpen;
    let textContent = '';
    
    if (!tagOpen.endsWith('/>') && tagName !== 'img' && tagName !== 'input' && tagName !== 'br' && tagName !== 'area' && tagName !== 'link' && tagName !== 'base') {
      // Find the closing tag
      const closingTag = `</${tagName}>`;
      const remainingHtml = html.substring(tagEnd);
      const closingIndex = remainingHtml.indexOf(closingTag);
      
      if (closingIndex !== -1) {
        textContent = remainingHtml.substring(0, closingIndex);
        fullTag = html.substring(tagStart, tagEnd + closingIndex + closingTag.length);
      }
    }
    
    // Extract text content (remove nested tags for display)
    const cleanText = textContent.replace(/<[^>]*>/g, '').trim();
    
    // Determine if it's a button (check for button class or button tag)
    const isButton = tagName === 'button' || 
                    /class\s*=\s*["'][^"']*button[^"']*["']/i.test(tagOpen) ||
                    /class\s*=\s*["'][^"']*cta[^"']*["']/i.test(tagOpen);
    
    items.push({
      index: index++,
      type: isButton ? 'button' : 'link',
      url: hrefUrl,
      label: cleanText || (isButton ? 'Button' : 'Link'),
      fullTag,
      position: tagStart,
    });
  }

  // Sort by position in HTML
  items.sort((a, b) => a.position - b.position);
  // Re-index after sorting
  items.forEach((item, idx) => {
    item.index = idx;
  });

  return items;
}

export function URLEditorDialog({ html, onUpdate, onClose }: URLEditorDialogProps) {
  const [items, setItems] = useState<URLItem[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editUrl, setEditUrl] = useState('');

  // Re-parse HTML whenever it changes
  useEffect(() => {
    const newItems = parseURLsFromHTML(html);
    setItems(newItems);
    // Reset editing if the item being edited no longer exists or changed
    if (editingIndex !== null) {
      const editedItem = newItems.find(item => item.index === editingIndex);
      if (!editedItem || editedItem.url !== editUrl) {
        setEditingIndex(null);
        setEditUrl('');
      }
    }
  }, [html]);

  const handleStartEdit = (item: URLItem) => {
    setEditingIndex(item.index);
    setEditUrl(item.url);
  };

  const handleSaveEdit = (item: URLItem) => {
    if (editUrl.trim()) {
      onUpdate(item.type, item.index, editUrl.trim());
      // Update local state
      const updatedItems = items.map(i => 
        i.index === item.index ? { ...i, url: editUrl.trim() } : i
      );
      setItems(updatedItems);
    }
    setEditingIndex(null);
    setEditUrl('');
  };

  const handleCancelEdit = () => {
    setEditingIndex(null);
    setEditUrl('');
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'link':
        return <Link className="h-4 w-4 text-green-500" />;
      case 'button':
        return <MousePointerClick className="h-4 w-4 text-purple-500" />;
      default:
        return null;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'link':
        return 'Link';
      case 'button':
        return 'Call-to-Action';
      default:
        return type;
    }
  };

  if (items.length === 0) {
    return (
      <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] border-0 shadow-2xl bg-white/95 backdrop-blur-xl">
        <DialogHeader className="pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-1 h-8 bg-gradient-to-b from-green-500 to-emerald-600 rounded-full"></div>
            <DialogTitle className="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
              Edit Links & Buttons
            </DialogTitle>
          </div>
          <DialogDescription className="text-sm text-slate-600 mt-1">
            No links or buttons found in your HTML template.
          </DialogDescription>
        </DialogHeader>
          <div className="flex justify-end pt-4">
            <Button variant="outline" onClick={onClose} className="px-5 transition-all hover:scale-105">
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[650px] max-h-[85vh] overflow-y-auto border-0 shadow-2xl bg-white/95 backdrop-blur-xl">
        <DialogHeader className="pb-4 border-b border-slate-100 sticky top-0 bg-white/95 backdrop-blur-sm z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-1 h-8 bg-gradient-to-b from-green-500 to-emerald-600 rounded-full"></div>
            <DialogTitle className="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
              Edit Links & Buttons
            </DialogTitle>
          </div>
          <DialogDescription className="text-sm text-slate-600 mt-1">
            Customize links and call-to-action buttons in your template. All styling will be preserved.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 py-6">
          {items.map((item) => (
            <div
              key={item.index}
              className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                editingIndex === item.index
                  ? 'border-green-500 bg-green-50/50 shadow-md'
                  : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/50 hover:shadow-sm'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-1 p-2 rounded-lg bg-gradient-to-br from-green-50 to-emerald-50">
                  {getIcon(item.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2.5 mb-3">
                    <span className="text-xs font-bold text-green-700 uppercase tracking-wide px-2 py-1 bg-green-100 rounded-md">
                      {getTypeLabel(item.type)}
                    </span>
                    <span className="text-sm font-semibold text-slate-900 truncate">
                      {item.label}
                    </span>
                  </div>
                  
                  {editingIndex === item.index ? (
                    <div className="space-y-3">
                      <Input
                        value={editUrl}
                        onChange={(e) => setEditUrl(e.target.value)}
                        placeholder="Enter new URL"
                        className="text-sm border-2 border-slate-200 focus:border-green-500 rounded-lg py-2.5"
                      />
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => handleSaveEdit(item)}
                          disabled={!editUrl.trim()}
                          className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white border-0 shadow-md hover:shadow-lg transition-all hover:scale-105"
                        >
                          Save
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={handleCancelEdit}
                          className="border-slate-200 hover:bg-slate-50 transition-all hover:scale-105"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="text-xs text-slate-600 truncate bg-slate-50 p-3 rounded-lg border border-slate-200 font-mono">
                        {item.url}
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleStartEdit(item)}
                          className="border-green-200 hover:border-green-400 hover:bg-green-50 text-green-700 transition-all hover:scale-105"
                        >
                          Edit URL
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end pt-4 border-t border-slate-100 sticky bottom-0 bg-white/95 backdrop-blur-sm">
          <Button 
            variant="outline" 
            onClick={onClose}
            className="px-5 border-slate-200 hover:bg-slate-50 transition-all hover:scale-105"
          >
            Done
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

