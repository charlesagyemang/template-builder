'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { FileText, Edit } from 'lucide-react';

interface TextBlock {
  index: number;
  type: 'paragraph' | 'heading' | 'cell' | 'div' | 'span';
  preview: string;
  fullHTML: string;
  innerHTML: string;
  outerTag: string;
  closingTag: string;
  position: number;
}

interface TextEditorDialogProps {
  html: string;
  onUpdate: (index: number, newContent: string) => void;
  onClose: () => void;
}

function parseTextBlocks(html: string): TextBlock[] {
  const blocks: TextBlock[] = [];
  const processedRanges: Array<{ start: number; end: number }> = [];
  let index = 0;

  // Helper to check if a position is already processed
  const isAlreadyProcessed = (start: number, end: number): boolean => {
    return processedRanges.some(range => 
      (start >= range.start && start <= range.end) ||
      (end >= range.start && end <= range.end) ||
      (start <= range.start && end >= range.end)
    );
  };

  // Helper to mark a range as processed
  const markProcessed = (start: number, end: number) => {
    processedRanges.push({ start, end });
  };

  // Parse paragraphs FIRST (highest priority - most specific)
  const pRegex = /<p[^>]*>([\s\S]*?)<\/p>/gi;
  let pMatch;
  while ((pMatch = pRegex.exec(html)) !== null) {
    const start = pMatch.index || 0;
    const end = start + pMatch[0].length;
    const fullHTML = pMatch[0];
    const innerHTML = pMatch[1];
    const preview = innerHTML.replace(/<[^>]*>/g, '').trim().substring(0, 100);
    
    if (preview.length > 0 && !isAlreadyProcessed(start, end)) {
      const outerTag = fullHTML.substring(0, fullHTML.indexOf('>') + 1);
      blocks.push({
        index: index++,
        type: 'paragraph',
        preview,
        fullHTML,
        innerHTML,
        outerTag,
        closingTag: '</p>',
        position: start,
      });
      markProcessed(start, end);
    }
  }

  // Parse headings (h1-h6)
  const headingRegex = /<(h[1-6])[^>]*>([\s\S]*?)<\/\1>/gi;
  let headingMatch;
  while ((headingMatch = headingRegex.exec(html)) !== null) {
    const start = headingMatch.index || 0;
    const end = start + headingMatch[0].length;
    const fullHTML = headingMatch[0];
    const tagName = headingMatch[1];
    const innerHTML = headingMatch[2];
    const preview = innerHTML.replace(/<[^>]*>/g, '').trim().substring(0, 100);
    
    if (preview.length > 0 && !isAlreadyProcessed(start, end)) {
      const outerTag = fullHTML.substring(0, fullHTML.indexOf('>') + 1);
      blocks.push({
        index: index++,
        type: 'heading',
        preview,
        fullHTML,
        innerHTML,
        outerTag,
        closingTag: `</${tagName}>`,
        position: start,
      });
      markProcessed(start, end);
    }
  }

  // Parse table cells with text (td elements) - but skip if they only contain paragraphs
  const tdRegex = /<td[^>]*>([\s\S]*?)<\/td>/gi;
  let tdMatch;
  while ((tdMatch = tdRegex.exec(html)) !== null) {
    const start = tdMatch.index || 0;
    const end = start + tdMatch[0].length;
    
    // Skip if this range is already processed
    if (isAlreadyProcessed(start, end)) continue;
    
    const fullHTML = tdMatch[0];
    const innerHTML = tdMatch[1];
    
    // Check if td contains only paragraphs - if so, skip it (already extracted)
    const trimmedInner = innerHTML.trim();
    const onlyParagraphs = /^<p[^>]*>[\s\S]*<\/p>(\s*<p[^>]*>[\s\S]*<\/p>)*$/i.test(trimmedInner);
    if (onlyParagraphs) continue;
    
    // Skip if it only contains images or empty
    const textContent = innerHTML.replace(/<[^>]*>/g, '').trim();
    if (textContent.length > 0 && !/^<img[\s\S]*?<\/img>$/i.test(trimmedInner)) {
      const outerTag = fullHTML.substring(0, fullHTML.indexOf('>') + 1);
      const preview = textContent.substring(0, 100);
      
      blocks.push({
        index: index++,
        type: 'cell',
        preview,
        fullHTML,
        innerHTML,
        outerTag,
        closingTag: '</td>',
        position: start,
      });
      markProcessed(start, end);
    }
  }

  // Parse divs with text content - but skip if they only contain paragraphs or other processed elements
  const divRegex = /<div[^>]*>([\s\S]*?)<\/div>/gi;
  let divMatch;
  while ((divMatch = divRegex.exec(html)) !== null) {
    const start = divMatch.index || 0;
    const end = start + divMatch[0].length;
    
    // Skip if this range is already processed
    if (isAlreadyProcessed(start, end)) continue;
    
    const fullHTML = divMatch[0];
    const innerHTML = divMatch[1];
    const trimmedInner = innerHTML.trim();
    
    // Skip if div contains only paragraphs or headings (already extracted)
    const onlyParagraphsOrHeadings = /^<(p|h[1-6])[^>]*>[\s\S]*<\/(p|h[1-6])>(\s*<(p|h[1-6])[^>]*>[\s\S]*<\/(p|h[1-6])>)*$/i.test(trimmedInner);
    if (onlyParagraphsOrHeadings) continue;
    
    const textContent = innerHTML.replace(/<[^>]*>/g, '').trim();
    
    // Only include if it has meaningful text and isn't just structural
    if (textContent.length > 10 && !/^(table|tr|td|img|a)/i.test(trimmedInner.substring(0, 10))) {
      const outerTag = fullHTML.substring(0, fullHTML.indexOf('>') + 1);
      const preview = textContent.substring(0, 100);
      
      blocks.push({
        index: index++,
        type: 'div',
        preview,
        fullHTML,
        innerHTML,
        outerTag,
        closingTag: '</div>',
        position: start,
      });
      markProcessed(start, end);
    }
  }

  // Sort by position
  blocks.sort((a, b) => a.position - b.position);
  // Re-index after sorting
  blocks.forEach((block, idx) => {
    block.index = idx;
  });

  return blocks;
}

export function TextEditorDialog({ html, onUpdate, onClose }: TextEditorDialogProps) {
  const [blocks, setBlocks] = useState<TextBlock[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editContent, setEditContent] = useState('');

  // Re-parse HTML whenever it changes
  useEffect(() => {
    setBlocks(parseTextBlocks(html));
  }, [html]);

  const handleStartEdit = (block: TextBlock) => {
    setEditingIndex(block.index);
    setEditContent(block.innerHTML);
  };

  const handleSaveEdit = (block: TextBlock) => {
    if (editContent.trim() !== '') {
      onUpdate(block.index, editContent.trim());
    }
    setEditingIndex(null);
    setEditContent('');
  };

  const handleCancelEdit = () => {
    setEditingIndex(null);
    setEditContent('');
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'paragraph':
        return 'Paragraph';
      case 'heading':
        return 'Heading';
      case 'cell':
        return 'Table Cell';
      case 'div':
        return 'Div';
      default:
        return 'Text Block';
    }
  };

  if (blocks.length === 0) {
    return (
      <Dialog open={true} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-[500px] border-0 shadow-2xl bg-white/95 backdrop-blur-xl">
          <DialogHeader className="pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-1 h-8 bg-gradient-to-b from-purple-500 to-pink-600 rounded-full"></div>
              <DialogTitle className="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                Edit Text Content
              </DialogTitle>
            </div>
            <DialogDescription className="text-sm text-slate-600 mt-1">
              No text blocks found in your HTML template.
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
      <DialogContent className="sm:max-w-[750px] max-h-[85vh] overflow-y-auto border-0 shadow-2xl bg-white/95 backdrop-blur-xl">
        <DialogHeader className="pb-4 border-b border-slate-100 sticky top-0 bg-white/95 backdrop-blur-sm z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-1 h-8 bg-gradient-to-b from-purple-500 to-pink-600 rounded-full"></div>
            <DialogTitle className="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
              Edit Text Content
            </DialogTitle>
          </div>
          <DialogDescription className="text-sm text-slate-600 mt-1">
            Customize text blocks in your template. HTML structure and styling will be preserved.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 py-6">
          {blocks.map((block) => (
            <div
              key={block.index}
              className={`p-5 rounded-xl border-2 transition-all duration-200 ${
                editingIndex === block.index
                  ? 'border-purple-500 bg-purple-50/50 shadow-md'
                  : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/50 hover:shadow-sm'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="mt-1 p-2.5 rounded-lg bg-gradient-to-br from-purple-50 to-pink-50">
                  <FileText className={`h-5 w-5 ${editingIndex === block.index ? 'text-purple-600' : 'text-slate-500'}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2.5 mb-3">
                    <span className="text-xs font-bold text-purple-700 uppercase tracking-wide px-2.5 py-1 bg-purple-100 rounded-md">
                      {getTypeLabel(block.type)}
                    </span>
                  </div>
                  
                  {editingIndex === block.index ? (
                    <div className="space-y-3">
                      <Label className="text-sm font-semibold text-slate-700">Edit Content (HTML allowed)</Label>
                      <Textarea
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                        placeholder="Enter text content..."
                        className="min-h-[120px] font-mono text-sm border-2 border-slate-200 focus:border-purple-500 rounded-lg"
                        rows={6}
                      />
                      <div className="text-xs text-slate-600 bg-slate-50 p-2 rounded-lg border border-slate-200">
                        Variables like <code className="bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded font-mono text-xs">{`{{name}}`}</code> will be preserved
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => handleSaveEdit(block)}
                          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-0 shadow-md hover:shadow-lg transition-all hover:scale-105"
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
                      <div className="text-sm text-slate-700 bg-gradient-to-br from-slate-50 to-white p-4 rounded-lg border border-slate-200">
                        <div 
                          className="prose prose-sm max-w-none"
                          dangerouslySetInnerHTML={{ __html: block.preview || block.innerHTML }}
                        />
                      </div>
                      <div className="text-xs text-slate-500 font-mono truncate bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                        {block.preview || '(Empty)'}
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleStartEdit(block)}
                          className="border-purple-200 hover:border-purple-400 hover:bg-purple-50 text-purple-700 transition-all hover:scale-105"
                        >
                          <Edit className="h-3.5 w-3.5 mr-1.5" />
                          Edit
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

