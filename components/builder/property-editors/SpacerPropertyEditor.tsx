'use client';

import { SpacerComponentProps } from '@/types/component';
import { useBuilderStore } from '@/stores/builder-store';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface SpacerPropertyEditorProps {
  component: SpacerComponentProps;
  componentId: string;
}

export function SpacerPropertyEditor({ component, componentId }: SpacerPropertyEditorProps) {
  const updateComponent = useBuilderStore((state) => state.updateComponent);

  return (
    <div className="space-y-4">
      <div>
        <Label>Height (px)</Label>
        <Input
          type="number"
          value={component.height || 20}
          onChange={(e) =>
            updateComponent(componentId, { height: parseInt(e.target.value) || 20 } as any)
          }
        />
      </div>
    </div>
  );
}

