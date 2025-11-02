'use client';

import { TextComponentProps } from '@/types/component';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import { TextStyle } from '@tiptap/extension-text-style';
import { Color } from '@tiptap/extension-color';
import TextAlign from '@tiptap/extension-text-align';
import Underline from '@tiptap/extension-underline';
import Link from '@tiptap/extension-link';
import Highlight from '@tiptap/extension-highlight';
import FontFamily from '@tiptap/extension-font-family';
import { useEffect, useState } from 'react';
import { TextToolbar } from '@/components/builder/TextToolbar';

interface TextProps {
  component: TextComponentProps;
  isPreview?: boolean;
  isSelected?: boolean;
  onUpdate?: (content: string) => void;
}

export function Text({ component, isPreview = false, isSelected = false, onUpdate }: TextProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      Placeholder.configure({
        placeholder: 'Click to edit text...',
      }),
      TextStyle,
      Color,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      Underline,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          target: '_blank',
          rel: 'noopener noreferrer',
        },
      }),
      Highlight.configure({
        multicolor: true,
      }),
      FontFamily.configure({
        types: ['textStyle'],
      }),
    ],
    content: component.content || '',
    editable: !isPreview,
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      if (onUpdate) {
        onUpdate(editor.getHTML());
      }
    },
    editorProps: {
      attributes: {
        class: 'prose prose-sm max-w-none focus:outline-none min-h-[60px] px-3 py-2',
        style: `font-size: ${component.fontSize || 16}px; color: ${component.color || '#000000'}; font-family: ${component.fontFamily || 'Arial, sans-serif'}; line-height: ${component.lineHeight || 1.5};`,
      },
    },
  });

  // Update editable state when selection changes
  useEffect(() => {
    if (editor && mounted) {
      editor.setEditable(!isPreview);
      // Focus editor when selected
      if (isSelected && !isPreview) {
        setTimeout(() => editor.commands.focus(), 100);
      }
    }
  }, [editor, mounted, isPreview, isSelected]);

  useEffect(() => {
    if (editor && mounted && editor.getHTML() !== component.content) {
      editor.commands.setContent(component.content || '');
    }
  }, [component.content, editor, mounted]);

  if (!mounted || !editor) {
    // Render a simple div during SSR and initial load
    const style: React.CSSProperties = {
      fontSize: component.fontSize ? `${component.fontSize}px` : '16px',
      color: component.color || '#000000',
      fontFamily: component.fontFamily || 'Arial, sans-serif',
      textAlign: component.textAlign || 'left',
      fontWeight: component.fontWeight || 'normal',
      lineHeight: component.lineHeight || 1.5,
      padding: component.padding
        ? `${component.padding.top || 0}px ${component.padding.right || 0}px ${component.padding.bottom || 0}px ${component.padding.left || 0}px`
        : '0',
    };
    return (
      <div
        style={style}
        className={isSelected && !isPreview ? 'ring-2 ring-blue-500' : ''}
        dangerouslySetInnerHTML={{ __html: component.content || '' }}
      />
    );
  }

  const style: React.CSSProperties = {
    fontSize: component.fontSize ? `${component.fontSize}px` : '16px',
    color: component.color || '#000000',
    fontFamily: component.fontFamily || 'Arial, sans-serif',
    textAlign: component.textAlign || 'left',
    fontWeight: component.fontWeight || 'normal',
    lineHeight: component.lineHeight || 1.5,
    padding: component.padding
      ? `${component.padding.top || 0}px ${component.padding.right || 0}px ${component.padding.bottom || 0}px ${component.padding.left || 0}px`
      : '0',
  };

  return (
    <div
      style={style}
      className={`${isSelected && !isPreview ? 'ring-2 ring-blue-500 ring-offset-2' : ''} cursor-text rounded-lg`}
      onMouseDown={(e) => {
        // Prevent drag when clicking on editor
        if ((e.target as HTMLElement).closest('.ProseMirror')) {
          e.stopPropagation();
        }
      }}
    >
      {!isPreview && isSelected && <TextToolbar editor={editor} />}
      <div className={!isPreview && isSelected ? 'border border-t-0 border-gray-200 rounded-b-lg' : ''}>
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}

