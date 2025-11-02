'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Component } from '@/types/component';
import { ComponentRenderer } from '@/components/email/ComponentRenderer';
import { useBuilderStore } from '@/stores/builder-store';

interface SortableComponentProps {
  component: Component;
}

export function SortableComponent({ component }: SortableComponentProps) {
  const previewMode = useBuilderStore((state) => state.previewMode);
  const isPreview = false; // Always editable in builder mode

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: component.id,
    data: {
      type: 'component',
      component,
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div 
      ref={setNodeRef} 
      data-id={component.id}
      style={style}
      {...attributes}
      {...(component.type !== 'text' ? listeners : {})}
      onMouseDown={(e) => {
        // Don't activate drag for text editor
        if ((e.target as HTMLElement).closest('.ProseMirror')) {
          e.stopPropagation();
        } else {
          // Apply drag listeners manually for non-text components
          if (component.type !== 'text' && listeners?.onMouseDown) {
            listeners.onMouseDown(e);
          }
        }
      }}
    >
      <ComponentRenderer component={component} isPreview={isPreview} />
    </div>
  );
}

