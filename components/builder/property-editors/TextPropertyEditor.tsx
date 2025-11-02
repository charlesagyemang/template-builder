'use client';

import { TextComponentProps } from '@/types/component';
import { useBuilderStore } from '@/stores/builder-store';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { AlignLeft, AlignCenter, AlignRight, AlignJustify } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

interface TextPropertyEditorProps {
  component: TextComponentProps;
  componentId: string;
}

export function TextPropertyEditor({ component, componentId }: TextPropertyEditorProps) {
  const updateComponent = useBuilderStore((state) => state.updateComponent);
  const padding = component.padding || { top: 0, right: 0, bottom: 0, left: 0 };

  return (
    <div className="space-y-4">
      <div>
        <Label className="text-sm font-semibold mb-2 block">Typography</Label>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label className="text-xs text-gray-500">Font Size (px)</Label>
            <Input
              type="number"
              min="8"
              max="72"
              value={component.fontSize || 16}
              onChange={(e) =>
                updateComponent(componentId, { fontSize: parseInt(e.target.value) || 16 } as any)
              }
              className="h-8"
            />
          </div>
          <div>
            <Label className="text-xs text-gray-500">Line Height</Label>
            <Input
              type="number"
              step="0.1"
              min="0.5"
              max="3"
              value={component.lineHeight || 1.5}
              onChange={(e) =>
                updateComponent(componentId, { lineHeight: parseFloat(e.target.value) || 1.5 } as any)
              }
              className="h-8"
            />
          </div>
        </div>
      </div>

      <div>
        <Label className="text-xs text-gray-500">Font Family</Label>
        <Select
          value={component.fontFamily || 'Arial, sans-serif'}
          onValueChange={(value) =>
            updateComponent(componentId, { fontFamily: value } as any)
          }
        >
          <SelectTrigger className="h-8">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Arial, sans-serif">Arial</SelectItem>
            <SelectItem value="Helvetica, sans-serif">Helvetica</SelectItem>
            <SelectItem value="Georgia, serif">Georgia</SelectItem>
            <SelectItem value="'Times New Roman', serif">Times New Roman</SelectItem>
            <SelectItem value="Verdana, sans-serif">Verdana</SelectItem>
            <SelectItem value="'Courier New', monospace">Courier New</SelectItem>
            <SelectItem value="'Comic Sans MS', cursive">Comic Sans MS</SelectItem>
            <SelectItem value="Impact, fantasy">Impact</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label className="text-xs text-gray-500">Font Weight</Label>
        <Select
          value={component.fontWeight || 'normal'}
          onValueChange={(value) =>
            updateComponent(componentId, { fontWeight: value as any } as any)
          }
        >
          <SelectTrigger className="h-8">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="100">Thin (100)</SelectItem>
            <SelectItem value="300">Light (300)</SelectItem>
            <SelectItem value="normal">Normal (400)</SelectItem>
            <SelectItem value="500">Medium (500)</SelectItem>
            <SelectItem value="600">Semi Bold (600)</SelectItem>
            <SelectItem value="bold">Bold (700)</SelectItem>
            <SelectItem value="800">Extra Bold (800)</SelectItem>
            <SelectItem value="900">Black (900)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Separator />

      <div>
        <Label className="text-sm font-semibold mb-2 block">Colors</Label>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label className="text-xs text-gray-500">Text Color</Label>
            <div className="flex gap-2 mt-1">
              <Input
                type="color"
                value={component.color || '#000000'}
                onChange={(e) => updateComponent(componentId, { color: e.target.value } as any)}
                className="w-16 h-8 cursor-pointer"
              />
              <Input
                value={component.color || '#000000'}
                onChange={(e) => updateComponent(componentId, { color: e.target.value } as any)}
                placeholder="#000000"
                className="flex-1 h-8"
              />
            </div>
          </div>
        </div>
      </div>

      <Separator />

      <div>
        <Label className="text-sm font-semibold mb-2 block">Alignment</Label>
        <div className="flex gap-2">
          <Button
            variant={component.textAlign === 'left' ? 'default' : 'outline'}
            size="sm"
            onClick={() => updateComponent(componentId, { textAlign: 'left' } as any)}
            className="flex-1"
            type="button"
          >
            <AlignLeft className="h-4 w-4 mr-1" />
            Left
          </Button>
          <Button
            variant={component.textAlign === 'center' ? 'default' : 'outline'}
            size="sm"
            onClick={() => updateComponent(componentId, { textAlign: 'center' } as any)}
            className="flex-1"
            type="button"
          >
            <AlignCenter className="h-4 w-4 mr-1" />
            Center
          </Button>
          <Button
            variant={component.textAlign === 'right' ? 'default' : 'outline'}
            size="sm"
            onClick={() => updateComponent(componentId, { textAlign: 'right' } as any)}
            className="flex-1"
            type="button"
          >
            <AlignRight className="h-4 w-4 mr-1" />
            Right
          </Button>
          <Button
            variant={component.textAlign === 'justify' ? 'default' : 'outline'}
            size="sm"
            onClick={() => updateComponent(componentId, { textAlign: 'justify' } as any)}
            className="flex-1"
            type="button"
          >
            <AlignJustify className="h-4 w-4 mr-1" />
            Justify
          </Button>
        </div>
      </div>

      <Separator />

      <div>
        <Label className="text-sm font-semibold mb-2 block">Padding (px)</Label>
        <div className="grid grid-cols-4 gap-2">
          <div>
            <Label className="text-xs text-gray-500">Top</Label>
            <Input
              type="number"
              min="0"
              value={padding.top || 0}
              onChange={(e) =>
                updateComponent(componentId, {
                  padding: { ...padding, top: parseInt(e.target.value) || 0 },
                } as any)
              }
              className="h-8"
            />
          </div>
          <div>
            <Label className="text-xs text-gray-500">Right</Label>
            <Input
              type="number"
              min="0"
              value={padding.right || 0}
              onChange={(e) =>
                updateComponent(componentId, {
                  padding: { ...padding, right: parseInt(e.target.value) || 0 },
                } as any)
              }
              className="h-8"
            />
          </div>
          <div>
            <Label className="text-xs text-gray-500">Bottom</Label>
            <Input
              type="number"
              min="0"
              value={padding.bottom || 0}
              onChange={(e) =>
                updateComponent(componentId, {
                  padding: { ...padding, bottom: parseInt(e.target.value) || 0 },
                } as any)
              }
              className="h-8"
            />
          </div>
          <div>
            <Label className="text-xs text-gray-500">Left</Label>
            <Input
              type="number"
              min="0"
              value={padding.left || 0}
              onChange={(e) =>
                updateComponent(componentId, {
                  padding: { ...padding, left: parseInt(e.target.value) || 0 },
                } as any)
              }
              className="h-8"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
