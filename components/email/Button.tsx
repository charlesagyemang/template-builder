'use client';

import { ButtonComponentProps } from '@/types/component';

interface ButtonProps {
  component: ButtonComponentProps;
  isPreview?: boolean;
  isSelected?: boolean;
}

export function Button({ component, isPreview = false, isSelected = false }: ButtonProps) {
  const style: React.CSSProperties = {
    backgroundColor: component.backgroundColor || '#007bff',
    color: component.textColor || '#ffffff',
    borderRadius: component.borderRadius ? `${component.borderRadius}px` : '4px',
    fontSize: component.fontSize ? `${component.fontSize}px` : '16px',
    fontWeight: component.fontWeight || 'bold',
    padding: component.padding
      ? `${component.padding.top || 12}px ${component.padding.right || 24}px ${component.padding.bottom || 12}px ${component.padding.left || 24}px`
      : '12px 24px',
    display: 'inline-block',
    textDecoration: 'none',
    textAlign: 'center',
  };

  return (
    <div
      className={isSelected && !isPreview ? 'ring-2 ring-blue-500' : ''}
      style={{ textAlign: 'center', padding: '10px 0' }}
    >
      <a href={component.href || '#'} style={style}>
        {component.text || 'Button'}
      </a>
    </div>
  );
}

