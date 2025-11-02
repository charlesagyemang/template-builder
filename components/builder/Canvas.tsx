'use client';

import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useBuilderStore } from '@/stores/builder-store';
import { ComponentRenderer } from '@/components/email/ComponentRenderer';
import { SortableComponent } from './SortableComponent';

interface CanvasProps {
  isPreview?: boolean;
}

export function Canvas({ isPreview = false }: CanvasProps) {
  const template = useBuilderStore((state) => state.template);
  const previewMode = useBuilderStore((state) => state.previewMode);

  const { setNodeRef, isOver } = useDroppable({
    id: 'canvas',
    data: {
      isCanvas: true,
    },
  });

  const width = previewMode === 'mobile' ? '375px' : '600px';

  return (
    <div className="flex-1 overflow-auto bg-gray-100 p-8">
      <div className="flex justify-center">
        <div
          ref={setNodeRef}
          data-canvas="true"
          className={`bg-white shadow-lg transition-all relative ${
            isOver ? 'ring-2 ring-blue-500 ring-offset-2' : ''
          }`}
          style={{
            width,
            minHeight: '1200px',
            maxWidth: '100%',
            height: 'auto',
          }}
        >
          {template.components.length === 0 ? (
            <div className="h-full flex items-center justify-center text-gray-400 p-8">
              <div className="text-center">
                <p className="text-lg mb-2">Empty Canvas</p>
                <p className="text-sm">
                  {isPreview ? 'No content to preview' : 'Drag components from the left panel to get started'}
                </p>
              </div>
            </div>
          ) : isPreview ? (
            <div style={{ padding: '20px' }}>
              {template.components.map((component) => (
                <ComponentRenderer key={component.id} component={component} isPreview={true} />
              ))}
            </div>
          ) : (
            <div style={{ padding: '20px' }}>
              <SortableContext
                items={template.components.map((c) => c.id)}
                strategy={verticalListSortingStrategy}
              >
                <div>
                  {template.components.map((component) => (
                    <SortableComponent key={component.id} component={component} />
                  ))}
                </div>
              </SortableContext>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

