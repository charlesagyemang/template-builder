'use client';

import { DividerComponentProps } from '@/types/component';
import { useBuilderStore } from '@/stores/builder-store';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface DividerPropertyEditorProps {
  component: DividerComponentProps;
  componentId: string;
}

export function DividerPropertyEditor({ component, componentId }: DividerPropertyEditorProps) {
  const updateComponent = useBuilderStore((state) => state.updateComponent);

  return (
    <div className="space-y-4">
      <div>
        <Label>Color</Label>
        <div className="flex gap-2">
          <Input
            type="color"
            value={component.color || '#cccccc'}
            onChange={(e) =>
              updateComponent(componentId, { color: e.target.value } as any)
            }
            className="w-20"
          />
          <Input
            value={component.color || '#cccccc'}
            onChange={(e) =>
              updateComponent(componentId, { color: e.target.value } as any)
            }
            placeholder="#cccccc"
          />
        </div>
      </div>
      <div>
        <Label>Width (px)</Label>
        <Input
          type="number"
          value={component.width || 1}
          onChange={(e) =>
            updateComponent(componentId, { width: parseInt(e.target.value) || 1 } as any)
          }
        />
      </div>
      <div>
        <Label>Style</Label>
        <Select
          value={component.style || 'solid'}
          onValueChange={(value) =>
            updateComponent(componentId, { style: value as any } as any)
          }
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="solid">Solid</SelectItem>
            <SelectItem value="dashed">Dashed</SelectItem>
            <SelectItem value="dotted">Dotted</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label>Align</Label>
        <Select
          value={component.align || 'center'}
          onValueChange={(value) =>
            updateComponent(componentId, { align: value as any } as any)
          }
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="left">Left</SelectItem>
            <SelectItem value="center">Center</SelectItem>
            <SelectItem value="right">Right</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

