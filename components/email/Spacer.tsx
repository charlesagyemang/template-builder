'use client';

import { SpacerComponentProps } from '@/types/component';

interface SpacerProps {
  component: SpacerComponentProps;
  isPreview?: boolean;
  isSelected?: boolean;
}

export function Spacer({ component, isPreview = false, isSelected = false }: SpacerProps) {
  return (
    <div
      style={{ height: `${component.height || 20}px` }}
      className={isSelected && !isPreview ? 'ring-2 ring-blue-500 bg-blue-50' : ''}
    />
  );
}

