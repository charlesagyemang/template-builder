'use client';

import { Component } from '@/types/component';
import { useBuilderStore } from '@/stores/builder-store';
import { Text } from './Text';
import { Image } from './Image';
import { Button } from './Button';
import { Section } from './Section';
import { Column } from './Column';
import { Spacer } from './Spacer';
import { Divider } from './Divider';
import { DroppableSection } from '@/components/builder/DroppableSection';

interface ComponentRendererProps {
  component: Component;
  isPreview?: boolean;
  depth?: number;
}

export function ComponentRenderer({ component, isPreview = false, depth = 0 }: ComponentRendererProps) {
  const selectedComponentId = useBuilderStore((state) => state.selectedComponentId);
  const hoveredComponentId = useBuilderStore((state) => state.hoveredComponentId);
  const selectComponent = useBuilderStore((state) => state.selectComponent);

  const isSelected = component.id === selectedComponentId;
  const isHovered = component.id === hoveredComponentId;

  const handleClick = (e: React.MouseEvent) => {
    if (!isPreview) {
      e.stopPropagation();
      selectComponent(component.id);
    }
  };

  switch (component.type) {
    case 'text':
      return (
        <div onClick={handleClick}>
          <Text
            component={component.props as any}
            isPreview={isPreview}
            isSelected={isSelected}
            onUpdate={(content) => {
              useBuilderStore.getState().updateComponent(component.id, { content } as any);
            }}
          />
        </div>
      );

    case 'image':
      return (
        <div onClick={handleClick}>
          <Image
            component={component.props as any}
            isPreview={isPreview}
            isSelected={isSelected}
            onUpload={() => {
              // Trigger file input in property panel
              const input = document.querySelector(`#image-upload-${component.id}`) as HTMLInputElement;
              if (input) {
                input.click();
              }
            }}
          />
        </div>
      );

    case 'button':
      return (
        <div onClick={handleClick}>
          <Button
            component={component.props as any}
            isPreview={isPreview}
            isSelected={isSelected}
          />
        </div>
      );

    case 'section':
      // Use DroppableSection in builder mode, regular Section in preview
      if (!isPreview) {
        return (
          <div onClick={handleClick}>
            <DroppableSection
              component={{ ...component.props, children: component.children, id: component.id } as any}
              isPreview={isPreview}
              isSelected={isSelected}
            />
          </div>
        );
      }
      return (
        <div onClick={handleClick}>
          <Section
            component={{ ...component.props, children: component.children } as any}
            isPreview={isPreview}
            isSelected={isSelected}
          />
        </div>
      );

    case 'column':
      return (
        <div onClick={handleClick}>
          <Column
            component={{ ...component.props, children: component.children } as any}
            isPreview={isPreview}
            isSelected={isSelected}
          />
        </div>
      );

    case 'spacer':
      return (
        <div onClick={handleClick}>
          <Spacer
            component={component.props as any}
            isPreview={isPreview}
            isSelected={isSelected}
          />
        </div>
      );

    case 'divider':
      return (
        <div onClick={handleClick}>
          <Divider
            component={component.props as any}
            isPreview={isPreview}
            isSelected={isSelected}
          />
        </div>
      );

    default:
      return null;
  }
}

