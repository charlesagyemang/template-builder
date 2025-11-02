'use client';

import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Type, Image as ImageIcon, MousePointerClick, Square, GripVertical, Columns, Minus, SeparatorHorizontal } from 'lucide-react';
import { useDraggable } from '@dnd-kit/core';
import { ComponentType } from '@/types/component';

interface PaletteItem {
  type: ComponentType;
  label: string;
  icon: React.ReactNode;
  description: string;
}

const paletteItems: PaletteItem[] = [
  {
    type: 'section',
    label: 'Section',
    icon: <Square className="h-5 w-5" />,
    description: 'Container for other components',
  },
  {
    type: 'column',
    label: 'Column',
    icon: <Columns className="h-5 w-5" />,
    description: 'Column layout (1-12 grid)',
  },
  {
    type: 'text',
    label: 'Text',
    icon: <Type className="h-5 w-5" />,
    description: 'Rich text editor',
  },
  {
    type: 'image',
    label: 'Image',
    icon: <ImageIcon className="h-5 w-5" />,
    description: 'Image with upload',
  },
  {
    type: 'button',
    label: 'Button',
    icon: <MousePointerClick className="h-5 w-5" />,
    description: 'Call-to-action button',
  },
  {
    type: 'spacer',
    label: 'Spacer',
    icon: <Minus className="h-5 w-5" />,
    description: 'Vertical spacing',
  },
  {
    type: 'divider',
    label: 'Divider',
    icon: <SeparatorHorizontal className="h-5 w-5" />,
    description: 'Horizontal divider line',
  },
];

function DraggablePaletteItem({ item }: { item: PaletteItem }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `palette-${item.type}`,
    data: {
      type: item.type,
      source: 'palette',
    },
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  return (
    <Card
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`p-4 cursor-grab active:cursor-grabbing hover:bg-gray-50 transition-colors ${
        isDragging ? 'opacity-50' : ''
      }`}
    >
      <div className="flex items-center gap-3">
        <GripVertical className="h-4 w-4 text-gray-400" />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            {item.icon}
            <span className="font-medium">{item.label}</span>
          </div>
          <p className="text-xs text-gray-500 mt-1">{item.description}</p>
        </div>
      </div>
    </Card>
  );
}

export function ComponentPalette() {
  return (
    <div className="w-64 border-r border-gray-200 bg-white h-full flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h2 className="font-semibold text-lg">Components</h2>
        <p className="text-sm text-gray-500">Drag to add</p>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-2">
          {paletteItems.map((item) => (
            <DraggablePaletteItem key={item.type} item={item} />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}

