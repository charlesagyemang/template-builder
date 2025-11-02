'use client';

import { SectionComponentProps } from '@/types/component';
import { Component } from '@/types/component';
import { ComponentRenderer } from './ComponentRenderer';

interface SectionProps {
  component: SectionComponentProps & { children?: Component[] };
  isPreview?: boolean;
  isSelected?: boolean;
}

export function Section({ component, isPreview = false, isSelected = false }: SectionProps) {
  const hasColumns = component.children?.some(c => c.type === 'column');
  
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
    ...getAlignStyles(),
  };

  // If section has columns, render them in a table for proper email layout
  if (hasColumns && isPreview) {
    const columnComponents = component.children?.filter(c => c.type === 'column') || [];
    const otherComponents = component.children?.filter(c => c.type !== 'column') || [];
    
    return (
      <div
        style={style}
        className={isSelected && !isPreview ? 'ring-2 ring-blue-500' : ''}
      >
        {otherComponents.map((child) => (
          <ComponentRenderer
            key={child.id}
            component={child}
            isPreview={isPreview}
          />
        ))}
        <table role="presentation" cellSpacing={0} cellPadding={0} border={0} width="100%" style={{ backgroundColor: component.backgroundColor || '#ffffff' }}>
          <tbody>
            <tr>
              {columnComponents.map((child) => (
                <ComponentRenderer
                  key={child.id}
                  component={child}
                  isPreview={isPreview}
                />
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div
      style={style}
      className={isSelected && !isPreview ? 'ring-2 ring-blue-500' : ''}
    >
      {component.children?.map((child) => (
        <ComponentRenderer
          key={child.id}
          component={child}
          isPreview={isPreview}
        />
      ))}
    </div>
  );
}

