'use client';

import {
  DndContext,
  DragOverlay,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragEndEvent,
  DragOverEvent,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { useState, useRef } from 'react';
import { useBuilderStore } from '@/stores/builder-store';
import { ComponentProps } from '@/types/component';
import { v4 as uuidv4 } from 'uuid';
import { AlignmentGuides } from './AlignmentGuides';

interface DndProviderProps {
  children: React.ReactNode;
}

interface AlignmentGuide {
  type: 'horizontal' | 'vertical';
  position: number;
}

export function DndProvider({ children }: DndProviderProps) {
  const addComponent = useBuilderStore((state) => state.addComponent);
  const moveComponent = useBuilderStore((state) => state.moveComponent);
  const template = useBuilderStore((state) => state.template);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [alignmentGuides, setAlignmentGuides] = useState<AlignmentGuide[]>([]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // Start dragging after 8px of movement
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Detect alignment guides during drag
  const handleDragOver = (event: DragOverEvent) => {
    if (!event.active.rect.current.translated) {
      setAlignmentGuides([]);
      return;
    }
    
    const guides: AlignmentGuide[] = [];
    const activeRect = event.active.rect.current.translated;
    
    // Find the canvas container
    const canvasElement = document.querySelector('[data-canvas="true"]') as HTMLElement;
    if (!canvasElement) {
      setAlignmentGuides([]);
      return;
    }
    
    const canvasRect = canvasElement.getBoundingClientRect();
    const canvasCenterX = canvasRect.left + canvasRect.width / 2;
    
    // Get all other components
    const otherComponents = template.components.filter(c => c.id !== event.active.id);
    
    // Vertical alignment - check center alignment with canvas
    const activeCenterX = activeRect.left + activeRect.width / 2;
    const centerOffset = Math.abs(activeCenterX - canvasCenterX);
    
    if (centerOffset < 10) {
      guides.push({
        type: 'vertical',
        position: canvasCenterX,
      });
    }
    
    // Check alignment with other components
    otherComponents.forEach(component => {
      const element = document.querySelector(`[data-id="${component.id}"]`);
      if (!element) return;
      
      const rect = element.getBoundingClientRect();
      const otherCenterX = rect.left + rect.width / 2;
      const otherLeft = rect.left;
      const otherRight = rect.right;
      
      // Center alignment with other component
      if (Math.abs(activeCenterX - otherCenterX) < 10) {
        guides.push({
          type: 'vertical',
          position: otherCenterX,
        });
      }
      
      // Left edge alignment
      const activeLeft = activeRect.left;
      if (Math.abs(activeLeft - otherLeft) < 10) {
        guides.push({
          type: 'vertical',
          position: otherLeft,
        });
      }
      
      // Right edge alignment
      const activeRight = activeRect.right;
      if (Math.abs(activeRight - otherRight) < 10) {
        guides.push({
          type: 'vertical',
          position: otherRight,
        });
      }
    });
    
    setAlignmentGuides(guides);
  };

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
    setAlignmentGuides([]);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    setActiveId(null);

    if (!over) return;

    // Handle palette item drop
    if (active.data.current?.source === 'palette') {
      const componentType = active.data.current.type as ComponentProps['type'];

      // Create default props based on type
      let defaultProps: ComponentProps;

      switch (componentType) {
        case 'text':
          defaultProps = {
            id: uuidv4(),
            type: 'text',
            content: '<p>New text block</p>',
            fontSize: 16,
            color: '#000000',
            fontFamily: 'Arial, sans-serif',
            textAlign: 'left',
          };
          break;
        case 'image':
          defaultProps = {
            id: uuidv4(),
            type: 'image',
            alt: '',
            width: 100,
          };
          break;
        case 'button':
          defaultProps = {
            id: uuidv4(),
            type: 'button',
            text: 'Click Here',
            href: '#',
            backgroundColor: '#007bff',
            textColor: '#ffffff',
            borderRadius: 4,
            fontSize: 16,
          };
          break;
        case 'section':
          defaultProps = {
            id: uuidv4(),
            type: 'section',
            backgroundColor: '#ffffff',
            padding: { top: 20, right: 20, bottom: 20, left: 20 },
          };
          break;
        case 'column':
          defaultProps = {
            id: uuidv4(),
            type: 'column',
            width: 6, // 50% width (6/12)
            backgroundColor: 'transparent',
            padding: { top: 10, right: 10, bottom: 10, left: 10 },
          };
          break;
        case 'spacer':
          defaultProps = {
            id: uuidv4(),
            type: 'spacer',
            height: 20,
          };
          break;
        case 'divider':
          defaultProps = {
            id: uuidv4(),
            type: 'divider',
            color: '#cccccc',
            width: 1,
            style: 'solid',
            align: 'center',
          };
          break;
        default:
          return;
      }

      // Check if dropping on canvas or section
      const isCanvasTarget = over.id === 'canvas' || 
                            over.data?.current?.isCanvas ||
                            over.data?.current?.droppableId === 'canvas';
      
      const isSectionTarget = over.id?.toString().startsWith('section-') ||
                             over.data?.current?.isSection;
      
      if (isSectionTarget) {
        // Drop into section
        const sectionId = over.data?.current?.sectionId || over.id?.toString().replace('section-', '');
        addComponent(defaultProps, sectionId);
      } else if (isCanvasTarget) {
        // Drop on canvas (root level)
        addComponent(defaultProps);
      }
      return;
    }
    
    // Handle component reordering (existing components being dragged)
    const oldIndex = template.components.findIndex((c) => c.id === active.id);
    
    if (over.id === 'canvas') {
      // Dropped on canvas - move to end
      if (oldIndex !== -1 && oldIndex !== template.components.length - 1) {
        moveComponent(active.id as string, template.components.length - 1);
      }
      return;
    }
    
    const overIndex = template.components.findIndex((c) => c.id === over.id);
    
    if (oldIndex !== -1 && overIndex !== -1 && oldIndex !== overIndex) {
      // Reorder components
      moveComponent(active.id as string, overIndex);
      return;
    }
  };

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        {children}
        <DragOverlay>
          {activeId ? (
            <div className="opacity-50 bg-gray-100 p-4 rounded border-2 border-blue-500">
              Dragging...
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
      <AlignmentGuides guides={alignmentGuides} />
    </>
  );
}

