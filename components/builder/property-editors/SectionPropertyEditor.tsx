'use client';

import { SectionComponentProps } from '@/types/component';
import { useBuilderStore } from '@/stores/builder-store';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface SectionPropertyEditorProps {
  component: SectionComponentProps;
  componentId: string;
}

export function SectionPropertyEditor({ component, componentId }: SectionPropertyEditorProps) {
  const updateComponent = useBuilderStore((state) => state.updateComponent);

  const padding = component.padding || { top: 20, right: 20, bottom: 20, left: 20 };

  return (
    <div className="space-y-4">
      <div>
        <Label>Background Color</Label>
        <div className="flex gap-2">
          <Input
            type="color"
            value={component.backgroundColor || '#ffffff'}
            onChange={(e) => {
              updateComponent(componentId, { backgroundColor: e.target.value } as any);
            }}
            className="w-20"
          />
          <Input
            value={component.backgroundColor || '#ffffff'}
            onChange={(e) => {
              updateComponent(componentId, { backgroundColor: e.target.value } as any);
            }}
            placeholder="#ffffff"
          />
        </div>
      </div>
      <div>
        <Label>Width</Label>
        <Input
          type="text"
          value={component.width || '100%'}
          onChange={(e) =>
            updateComponent(componentId, { width: e.target.value } as any)
          }
          placeholder="100% or 600px"
        />
        <p className="text-xs text-gray-500 mt-1">Use % for percentage or px for pixels (e.g., 100%, 600px)</p>
      </div>
      <div>
        <Label>Max Width</Label>
        <Input
          type="text"
          value={component.maxWidth || ''}
          onChange={(e) =>
            updateComponent(componentId, { maxWidth: e.target.value || undefined } as any)
          }
          placeholder="600px"
        />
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
      <div>
        <Label>Padding</Label>
        <div className="grid grid-cols-4 gap-2">
          <div>
            <Label className="text-xs">Top</Label>
            <Input
              type="number"
              value={padding.top || 0}
              onChange={(e) =>
                updateComponent(componentId, {
                  padding: { ...padding, top: parseInt(e.target.value) || 0 },
                } as any)
              }
            />
          </div>
          <div>
            <Label className="text-xs">Right</Label>
            <Input
              type="number"
              value={padding.right || 0}
              onChange={(e) =>
                updateComponent(componentId, {
                  padding: { ...padding, right: parseInt(e.target.value) || 0 },
                } as any)
              }
            />
          </div>
          <div>
            <Label className="text-xs">Bottom</Label>
            <Input
              type="number"
              value={padding.bottom || 0}
              onChange={(e) =>
                updateComponent(componentId, {
                  padding: { ...padding, bottom: parseInt(e.target.value) || 0 },
                } as any)
              }
            />
          </div>
          <div>
            <Label className="text-xs">Left</Label>
            <Input
              type="number"
              value={padding.left || 0}
              onChange={(e) =>
                updateComponent(componentId, {
                  padding: { ...padding, left: parseInt(e.target.value) || 0 },
                } as any)
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}

