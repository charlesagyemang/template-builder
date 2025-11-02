'use client';

import { ColumnComponentProps } from '@/types/component';
import { useBuilderStore } from '@/stores/builder-store';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlignLeft, AlignCenter, AlignRight, MoveUp, MoveDown } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

interface ColumnPropertyEditorProps {
  component: ColumnComponentProps;
  componentId: string;
}

export function ColumnPropertyEditor({ component, componentId }: ColumnPropertyEditorProps) {
  const updateComponent = useBuilderStore((state) => state.updateComponent);

  const padding = component.padding || { top: 10, right: 10, bottom: 10, left: 10 };
  const margin = component.margin || { top: 0, right: 0, bottom: 0, left: 0 };
  const border = component.border || { width: 0, style: 'solid', color: '#cccccc', radius: 0 };

  return (
    <div className="space-y-4">
      {/* Width Control */}
      <div>
        <Label>Column Width</Label>
        <Select
          value={component.width?.toString() || '12'}
          onValueChange={(value) =>
            updateComponent(componentId, { width: parseInt(value) } as any)
          }
        >
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((w) => (
              <SelectItem key={w} value={w.toString()}>
                {w}/12 ({Math.round((w / 12) * 100)}%)
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <p className="text-xs text-gray-500 mt-1">
          Total columns in a row should equal 12
        </p>
      </div>

      <Separator />

      {/* Background */}
      <div>
        <Label>Background Color</Label>
        <div className="flex gap-2 mt-2">
          <Input
            type="color"
            value={component.backgroundColor || '#ffffff'}
            onChange={(e) =>
              updateComponent(componentId, { backgroundColor: e.target.value } as any)
            }
            className="w-16 h-10 cursor-pointer"
          />
          <Input
            value={component.backgroundColor || '#ffffff'}
            onChange={(e) =>
              updateComponent(componentId, { backgroundColor: e.target.value } as any)
            }
            placeholder="#ffffff"
            className="flex-1"
          />
        </div>
      </div>

      <Separator />

      {/* Alignment */}
      <div>
        <Label>Text Alignment</Label>
        <div className="flex gap-2 mt-2">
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
        </div>
      </div>

      <div>
        <Label>Vertical Alignment</Label>
        <Select
          value={component.verticalAlign || 'top'}
          onValueChange={(value) =>
            updateComponent(componentId, { verticalAlign: value as any } as any)
          }
        >
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="top">Top</SelectItem>
            <SelectItem value="middle">Middle</SelectItem>
            <SelectItem value="bottom">Bottom</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Separator />

      {/* Border */}
      <div>
        <Label>Border</Label>
        <div className="grid grid-cols-2 gap-2 mt-2">
          <div>
            <Label className="text-xs text-gray-500">Width (px)</Label>
            <Input
              type="number"
              min="0"
              value={border.width || 0}
              onChange={(e) =>
                updateComponent(componentId, {
                  border: { ...border, width: parseInt(e.target.value) || 0 },
                } as any)
              }
              className="h-8"
            />
          </div>
          <div>
            <Label className="text-xs text-gray-500">Style</Label>
            <Select
              value={border.style || 'solid'}
              onValueChange={(value) =>
                updateComponent(componentId, {
                  border: { ...border, style: value as any },
                } as any)
              }
            >
              <SelectTrigger className="h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="solid">Solid</SelectItem>
                <SelectItem value="dashed">Dashed</SelectItem>
                <SelectItem value="dotted">Dotted</SelectItem>
                <SelectItem value="none">None</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs text-gray-500">Color</Label>
            <Input
              type="color"
              value={border.color || '#cccccc'}
              onChange={(e) =>
                updateComponent(componentId, {
                  border: { ...border, color: e.target.value },
                } as any)
              }
              className="h-8 w-full cursor-pointer"
            />
          </div>
          <div>
            <Label className="text-xs text-gray-500">Radius (px)</Label>
            <Input
              type="number"
              min="0"
              value={border.radius || 0}
              onChange={(e) =>
                updateComponent(componentId, {
                  border: { ...border, radius: parseInt(e.target.value) || 0 },
                } as any)
              }
              className="h-8"
            />
          </div>
        </div>
      </div>

      <Separator />

      {/* Padding */}
      <div>
        <Label>Padding (px)</Label>
        <div className="grid grid-cols-4 gap-2 mt-2">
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

      {/* Margin */}
      <div>
        <Label>Margin (px)</Label>
        <div className="grid grid-cols-4 gap-2 mt-2">
          <div>
            <Label className="text-xs text-gray-500">Top</Label>
            <Input
              type="number"
              min="0"
              value={margin.top || 0}
              onChange={(e) =>
                updateComponent(componentId, {
                  margin: { ...margin, top: parseInt(e.target.value) || 0 },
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
              value={margin.right || 0}
              onChange={(e) =>
                updateComponent(componentId, {
                  margin: { ...margin, right: parseInt(e.target.value) || 0 },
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
              value={margin.bottom || 0}
              onChange={(e) =>
                updateComponent(componentId, {
                  margin: { ...margin, bottom: parseInt(e.target.value) || 0 },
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
              value={margin.left || 0}
              onChange={(e) =>
                updateComponent(componentId, {
                  margin: { ...margin, left: parseInt(e.target.value) || 0 },
                } as any)
              }
              className="h-8"
            />
          </div>
        </div>
      </div>

      <Separator />

      {/* Height Controls */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label>Min Height (px)</Label>
          <Input
            type="number"
            min="0"
            value={component.minHeight || ''}
            onChange={(e) =>
              updateComponent(componentId, {
                minHeight: parseInt(e.target.value) || undefined,
              } as any)
            }
            placeholder="Auto"
            className="h-8"
          />
        </div>
        <div>
          <Label>Max Height (px)</Label>
          <Input
            type="number"
            min="0"
            value={component.maxHeight || ''}
            onChange={(e) =>
              updateComponent(componentId, {
                maxHeight: parseInt(e.target.value) || undefined,
              } as any)
            }
            placeholder="Auto"
            className="h-8"
          />
        </div>
      </div>
    </div>
  );
}
