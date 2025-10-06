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
import { Textarea } from '@/components/ui/textarea';
import { Eraser } from 'lucide-react';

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
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Anotação da Tarefa</DialogTitle>
          <DialogDescription>
            {taskTitle}
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          {isEditing ? (
            <Textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Digite sua anotação aqui..."
              className="min-h-[150px]"
            />
          ) : (
            <div className="text-sm min-h-[150px] p-3 bg-secondary rounded-md">
              {content ? (
                <p className="whitespace-pre-wrap break-words">{content}</p>
              ) : (
                <p className="text-muted-foreground italic">Nenhuma anotação ainda. Clique em editar para adicionar uma.</p>
              )}
            </div>
          )}
        </div>
        <DialogFooter>
          {isEditing ? (
            <>
              <Button
                variant="ghost"
                className="mr-auto"
                onClick={() => setContent('')}
                disabled={!content}
              >
                <Eraser className="h-4 w-4 mr-2" />
                Limpar
              </Button>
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