import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import RichTextEditor from './RichTextEditor';

interface NoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  noteContent: string;
  onSave: (newContent: string) => void;
  taskTitle: string;
}

const NoteModal: React.FC<NoteModalProps> = ({ isOpen, onClose, noteContent, onSave, taskTitle }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(noteContent);

  useEffect(() => {
    setContent(noteContent);
    if (isOpen && !noteContent) {
      setIsEditing(true);
    } else {
      setIsEditing(false);
    }
  }, [isOpen, noteContent]);

  const handleSave = () => {
    onSave(content);
    setIsEditing(false);
    onClose();
  };

  const handleCancel = () => {
    setContent(noteContent);
    setIsEditing(false);
  };

  const handleClose = () => {
    setIsEditing(false);
    setContent(noteContent);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Anotação da Tarefa</DialogTitle>
          <DialogDescription>{taskTitle}</DialogDescription>
        </DialogHeader>
        <div className="py-4">
          {isEditing ? (
            <RichTextEditor initialContent={content} onChange={setContent} />
          ) : (
            <div className="text-sm min-h-[150px] p-3 bg-secondary rounded-md">
              {content ? (
                <div
                  className="prose prose-sm dark:prose-invert max-w-none"
                  dangerouslySetInnerHTML={{ __html: content }}
                />
              ) : (
                <p className="text-muted-foreground italic">Nenhuma anotação ainda. Clique em editar para adicionar uma.</p>
              )}
            </div>
          )}
        </div>
        <DialogFooter>
          {isEditing ? (
            <>
              <Button variant="outline" onClick={handleCancel}>Cancelar</Button>
              <Button onClick={handleSave}>Salvar</Button>
            </>
          ) : (
            <Button onClick={() => setIsEditing(true)}>Editar</Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default NoteModal;