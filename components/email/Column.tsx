'use client';

import { ColumnComponentProps } from '@/types/component';
import { Component } from '@/types/component';
import { ComponentRenderer } from './ComponentRenderer';

interface ColumnProps {
  component: ColumnComponentProps & { children?: Component[] };
  isPreview?: boolean;
  isSelected?: boolean;
}

export function Column({ component, isPreview = false, isSelected = false }: ColumnProps) {
  const padding = component.padding || { top: 10, right: 10, bottom: 10, left: 10 };
  const margin = component.margin || { top: 0, right: 0, bottom: 0, left: 0 };
  const border = component.border || { width: 0, style: 'solid', color: '#cccccc', radius: 0 };

  const style: React.CSSProperties = {
    backgroundColor: component.backgroundColor || 'transparent',
    padding: `${padding.top || 0}px ${padding.right || 0}px ${padding.bottom || 0}px ${padding.left || 0}px`,
    margin: `${margin.top || 0}px ${margin.right || 0}px ${margin.bottom || 0}px ${margin.left || 0}px`,
    width: component.width ? `${(component.width / 12) * 100}%` : '100%',
    display: isPreview ? 'table-cell' : 'inline-block',
    verticalAlign: component.verticalAlign || 'top',
    textAlign: component.textAlign || 'left',
    boxSizing: 'border-box',
    minHeight: component.minHeight ? `${component.minHeight}px` : undefined,
    maxHeight: component.maxHeight ? `${component.maxHeight}px` : undefined,
    borderWidth: border.width ? `${border.width}px` : '0',
    borderStyle: border.style || 'solid',
    borderColor: border.color || 'transparent',
    borderRadius: border.radius ? `${border.radius}px` : '0',
  };

  const hasChildren = component.children && component.children.length > 0;

  // In preview mode within a section with columns, render as table cell
  if (isPreview) {
    return (
      <td
        style={style}
      >
        {hasChildren ? (
          component.children!.map((child) => (
            <ComponentRenderer
              key={child.id}
              component={child}
              isPreview={isPreview}
            />
          ))
        ) : (
          <span className="text-gray-400 text-xs">Empty column</span>
        )}
      </td>
    );
  }

  return (
    <div
      style={style}
      className={`${
        isSelected ? 'ring-2 ring-blue-500 ring-offset-2' : ''
      } ${
        !hasChildren ? 'min-h-[60px] flex items-center justify-center bg-gray-50 border-2 border-dashed border-gray-200' : ''
      } transition-all`}
    >
      {hasChildren ? (
        component.children!.map((child) => (
          <ComponentRenderer
            key={child.id}
            component={child}
            isPreview={isPreview}
          />
        ))
      ) : (
        <div className="text-center text-gray-400 text-sm">
          <p className="font-medium">Empty Column</p>
          <p className="text-xs mt-1">Drop components here</p>
        </div>
      )}
    </div>
  );
}

