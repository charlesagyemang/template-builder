'use client';

import React from 'react';

interface AlignmentGuide {
  type: 'horizontal' | 'vertical';
  position: number;
}

interface AlignmentGuidesProps {
  guides: AlignmentGuide[];
}

export function AlignmentGuides({ guides }: AlignmentGuidesProps) {
  if (guides.length === 0) return null;

  return (
    <>
      {guides.map((guide, index) => (
        <div
          key={index}
          className="fixed pointer-events-none z-[9999]"
          style={{
            [guide.type === 'horizontal' ? 'top' : 'left']: `${guide.position}px`,
            [guide.type === 'horizontal' ? 'width' : 'height']: guide.type === 'horizontal' ? '100vw' : '2px',
            [guide.type === 'horizontal' ? 'height' : 'width']: guide.type === 'horizontal' ? '2px' : '100vh',
            backgroundColor: '#3b82f6',
            opacity: 0.9,
            boxShadow: '0 0 4px rgba(59, 130, 246, 0.8)',
          }}
        />
      ))}
    </>
  );
}

