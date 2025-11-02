'use client';

import { DividerComponentProps } from '@/types/component';

interface DividerProps {
  component: DividerComponentProps;
  isPreview?: boolean;
  isSelected?: boolean;
}

export function Divider({ component, isPreview = false, isSelected = false }: DividerProps) {
  const style: React.CSSProperties = {
    border: 'none',
    borderTop: `${component.width || 1}px ${component.style || 'solid'} ${component.color || '#cccccc'}`,
    width: '100%',
    margin: '10px 0',
  };

  return (
    <div
      style={{ textAlign: component.align || 'center', padding: '10px 0' }}
      className={isSelected && !isPreview ? 'ring-2 ring-blue-500' : ''}
    >
      <hr style={style} />
    </div>
  );
}

