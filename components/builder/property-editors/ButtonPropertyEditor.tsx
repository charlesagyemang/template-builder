'use client';

import { ButtonComponentProps } from '@/types/component';
import { useBuilderStore } from '@/stores/builder-store';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface ButtonPropertyEditorProps {
  component: ButtonComponentProps;
  componentId: string;
}

export function ButtonPropertyEditor({ component, componentId }: ButtonPropertyEditorProps) {
  const updateComponent = useBuilderStore((state) => state.updateComponent);

  return (
    <div className="space-y-4">
      <div>
        <Label>Button Text</Label>
        <Input
          value={component.text || ''}
          onChange={(e) => updateComponent(componentId, { text: e.target.value } as any)}
          placeholder="Click here"
        />
      </div>
      <div>
        <Label>Link URL</Label>
        <Input
          value={component.href || ''}
          onChange={(e) => updateComponent(componentId, { href: e.target.value } as any)}
          placeholder="https://..."
        />
      </div>
      <div>
        <Label>Background Color</Label>
        <div className="flex gap-2">
          <Input
            type="color"
            value={component.backgroundColor || '#007bff'}
            onChange={(e) =>
              updateComponent(componentId, { backgroundColor: e.target.value } as any)
            }
            className="w-20"
          />
          <Input
            value={component.backgroundColor || '#007bff'}
            onChange={(e) =>
              updateComponent(componentId, { backgroundColor: e.target.value } as any)
            }
            placeholder="#007bff"
          />
        </div>
      </div>
      <div>
        <Label>Text Color</Label>
        <div className="flex gap-2">
          <Input
            type="color"
            value={component.textColor || '#ffffff'}
            onChange={(e) =>
              updateComponent(componentId, { textColor: e.target.value } as any)
            }
            className="w-20"
          />
          <Input
            value={component.textColor || '#ffffff'}
            onChange={(e) =>
              updateComponent(componentId, { textColor: e.target.value } as any)
            }
            placeholder="#ffffff"
          />
        </div>
      </div>
      <div>
        <Label>Border Radius (px)</Label>
        <Input
          type="number"
          value={component.borderRadius || 4}
          onChange={(e) =>
            updateComponent(componentId, { borderRadius: parseInt(e.target.value) || 4 } as any)
          }
        />
      </div>
      <div>
        <Label>Font Size (px)</Label>
        <Input
          type="number"
          value={component.fontSize || 16}
          onChange={(e) =>
            updateComponent(componentId, { fontSize: parseInt(e.target.value) || 16 } as any)
          }
        />
      </div>
    </div>
  );
}

