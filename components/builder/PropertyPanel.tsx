'use client';

import { useBuilderStore } from '@/stores/builder-store';
import { ComponentProps } from '@/types/component';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Trash2, Copy } from 'lucide-react';
import { TextPropertyEditor } from './property-editors/TextPropertyEditor';
import { ImagePropertyEditor } from './property-editors/ImagePropertyEditor';
import { ButtonPropertyEditor } from './property-editors/ButtonPropertyEditor';
import { SectionPropertyEditor } from './property-editors/SectionPropertyEditor';
import { ColumnPropertyEditor } from './property-editors/ColumnPropertyEditor';
import { SpacerPropertyEditor } from './property-editors/SpacerPropertyEditor';
import { DividerPropertyEditor } from './property-editors/DividerPropertyEditor';

function findComponent(
  components: any[],
  id: string
): ComponentProps | null {
  for (const component of components) {
    if (component.id === id) {
      return component.props;
    }
    if (component.children) {
      const found = findComponent(component.children, id);
      if (found) return found;
    }
  }
  return null;
}

export function PropertyPanel() {
  const selectedComponentId = useBuilderStore((state) => state.selectedComponentId);
  const template = useBuilderStore((state) => state.template);
  const updateComponent = useBuilderStore((state) => state.updateComponent);
  const deleteComponent = useBuilderStore((state) => state.deleteComponent);
  const duplicateComponent = useBuilderStore((state) => state.duplicateComponent);

  if (!selectedComponentId) {
    return (
      <div className="w-80 border-l border-gray-200 bg-white h-full flex items-center justify-center">
        <div className="text-center text-gray-400 p-8">
          <p className="text-lg mb-2">No Selection</p>
          <p className="text-sm">Select a component to edit its properties</p>
        </div>
      </div>
    );
  }

  const component = findComponent(template.components, selectedComponentId);

  if (!component) {
    return null;
  }

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this component?')) {
      deleteComponent(selectedComponentId);
    }
  };

  const handleDuplicate = () => {
    duplicateComponent(selectedComponentId);
  };

  return (
    <div className="w-80 border-l border-gray-200 bg-white h-full flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-semibold text-lg">Properties</h2>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={handleDuplicate}
              title="Duplicate"
            >
              <Copy className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={handleDelete}
              title="Delete"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <p className="text-xs text-gray-500 capitalize">{component.type}</p>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          {component.type === 'text' && (
            <TextPropertyEditor component={component as any} componentId={selectedComponentId} />
          )}
          {component.type === 'image' && (
            <ImagePropertyEditor component={component as any} componentId={selectedComponentId} />
          )}
          {component.type === 'button' && (
            <ButtonPropertyEditor component={component as any} componentId={selectedComponentId} />
          )}
          {component.type === 'section' && (
            <SectionPropertyEditor component={component as any} componentId={selectedComponentId} />
          )}
          {component.type === 'column' && (
            <ColumnPropertyEditor component={component as any} componentId={selectedComponentId} />
          )}
          {component.type === 'spacer' && (
            <SpacerPropertyEditor component={component as any} componentId={selectedComponentId} />
          )}
          {component.type === 'divider' && (
            <DividerPropertyEditor component={component as any} componentId={selectedComponentId} />
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

