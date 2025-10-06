"use client";

import React from 'react';
import { Editor } from 'novel';

interface RichTextEditorProps {
  initialContent?: string;
  onChange: (value: string) => void;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({ initialContent, onChange }) => {
  return (
    <div className="relative w-full bg-background border rounded-lg">
      <Editor
        defaultValue={initialContent || ''}
        onUpdate={(editor) => {
          onChange(editor?.getHTML() || '');
        }}
        disableLocalStorage={true}
        className="relative min-h-[150px] w-full p-2"
      />
    </div>
  );
};

export default RichTextEditor;