'use client';

import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { SectionComponentProps } from '@/types/component';
import { Component } from '@/types/component';
import { ComponentRenderer } from '@/components/email/ComponentRenderer';
import { SortableComponent } from './SortableComponent';
import { useBuilderStore } from '@/stores/builder-store';

interface DroppableSectionProps {
  component: SectionComponentProps & { children?: Component[]; id: string };
  isPreview?: boolean;
  isSelected?: boolean;
}

export function DroppableSection({ component: componentProp, isPreview = false, isSelected = false }: DroppableSectionProps) {
  // Get latest component data from store to ensure reactivity
  const template = useBuilderStore((state) => state.template);
  
  // Find the actual component in the store
  const findComponentInTree = (components: Component[], id: string): Component | null => {
    for (const comp of components) {
      if (comp.id === id) return comp;
      if (comp.children) {
        const found = findComponentInTree(comp.children, id);
        if (found) return found;
      }
    }
    return null;
  };
  
  const storeComponent = findComponentInTree(template.components, componentProp.id);
  const component = storeComponent 
    ? { ...storeComponent.props, children: storeComponent.children, id: storeComponent.id } as SectionComponentProps & { children?: Component[]; id: string }
    : componentProp;

  const { setNodeRef, isOver } = useDroppable({
    id: `section-${component.id}`,
    data: {
      isSection: true,
      sectionId: component.id,
    },
  });

  // Parse width - handle both px and %
  const getWidth = () => {
    if (!component.width) return '100%';
    if (typeof component.width === 'number') return `${component.width}px`;
    return component.width;
  };

  const getMaxWidth = () => {
    if (!component.maxWidth) return undefined;
    if (typeof component.maxWidth === 'number') return `${component.maxWidth}px`;
    return component.maxWidth;
  };

  const getAlignStyles = () => {
    const align = component.align || 'center';
    if (align === 'center') {
      return { margin: '0 auto' };
    } else if (align === 'right') {
      return { marginLeft: 'auto', marginRight: '0' };
    } else {
      return { marginLeft: '0', marginRight: 'auto' };
    }
  };

  const style: React.CSSProperties = {
    backgroundColor: component.backgroundColor || '#ffffff',
    padding: component.padding
      ? `${component.padding.top || 0}px ${component.padding.right || 0}px ${component.padding.bottom || 0}px ${component.padding.left || 0}px`
      : '20px',
    width: getWidth(),
    maxWidth: getMaxWidth(),
    minHeight: '100px',
    ...getAlignStyles(),
  };


  const hasChildren = component.children && component.children.length > 0;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`${isSelected && !isPreview ? 'ring-2 ring-blue-500' : ''} ${
        isOver && !isPreview ? 'ring-2 ring-green-500 bg-green-50' : ''
      } transition-all`}
    >
      {!hasChildren && !isPreview ? (
        <div className="text-center text-gray-400 py-8 text-sm">
          Drop components here
        </div>
      ) : (
        <SortableContext
          items={component.children?.map(c => c.id) || []}
          strategy={verticalListSortingStrategy}
        >
          <div>
            {component.children?.map((child) => (
              <SortableComponent key={child.id} component={child} />
            ))}
          </div>
        </SortableContext>
      )}
    </div>
  );
}

