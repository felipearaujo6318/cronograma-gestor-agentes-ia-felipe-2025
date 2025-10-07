import React, { useState, memo, useEffect } from 'react';
import { LearningResource, Week } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Trash2, PlusCircle, ExternalLink, Pencil, Save, X } from 'lucide-react';

interface LearningResourcesProps {
  weekData: Week;
  resources: LearningResource[];
  onAddResource: (resourceData: Omit<LearningResource, 'id' | 'user_id'>) => void;
  onSaveEditResource: (resourceId: string, updatedData: { url: string; title: string; description: string; }) => void;
  onDeleteResource: (resourceId: string) => void;
  isAdding: boolean;
  setIsAdding: (isAdding: boolean) => void;
  editingResourceId: string | null;
  onStartEditing: (resource: LearningResource) => void;
  onCancelEditing: () => void;
}

const LearningResources: React.FC<LearningResourcesProps> = ({ 
  weekData, resources, onAddResource, onSaveEditResource, onDeleteResource,
  isAdding, setIsAdding, editingResourceId, onStartEditing, onCancelEditing
}) => {
  // Estado local para o formulário de ADICIONAR
  const [newResourceData, setNewResourceData] = useState({ url: '', title: '', description: '' });
  // Estado local para o formulário de EDITAR
  const [editFormData, setEditFormData] = useState({ url: '', title: '', description: '' });

  // Sincroniza o formulário de edição com o recurso selecionado
  useEffect(() => {
    if (editingResourceId) {
      const resourceToEdit = resources.find(r => r.id === editingResourceId);
      if (resourceToEdit) {
        setEditFormData({
          url: resourceToEdit.url,
          title: resourceToEdit.title || '',
          description: resourceToEdit.description || '',
        });
      }
    }
  }, [editingResourceId, resources]);

  const handleAdd = () => {
    if (!newResourceData.url) return;
    onAddResource({
      ...newResourceData,
      week_number: weekData.numero,
      module_name: weekData.modulos.join(', '),
    });
    setNewResourceData({ url: '', title: '', description: '' }); // Limpa o formulário local
  };

  const handleSaveEdit = () => {
    if (!editingResourceId) return;
    onSaveEditResource(editingResourceId, editFormData);
  };

  return (
    <div className="bg-blue-500/10 p-6 rounded-lg border border-blue-500/20 mt-6">
      <h3 className="text-xl font-bold mb-4">🔗 Recursos de Aprendizagem</h3>
      
      {isAdding ? (
        <div className="bg-card p-4 rounded-md border space-y-3 mb-4">
          <Input
            placeholder="URL do Recurso (obrigatório)"
            value={newResourceData.url}
            onChange={(e) => setNewResourceData(prev => ({ ...prev, url: e.target.value }))}
          />
          <Input
            placeholder="Título (opcional)"
            value={newResourceData.title}
            onChange={(e) => setNewResourceData(prev => ({ ...prev, title: e.target.value }))}
          />
          <Textarea
            placeholder="Descrição (opcional)"
            value={newResourceData.description}
            onChange={(e) => setNewResourceData(prev => ({ ...prev, description: e.target.value }))}
            rows={3}
          />
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setIsAdding(false)}>Cancelar</Button>
            <Button onClick={handleAdd}>Salvar Recurso</Button>
          </div>
        </div>
      ) : (
        <Button onClick={() => setIsAdding(true)} className="w-full mb-4">
          <PlusCircle className="h-4 w-4 mr-2" />
          Adicionar Novo Recurso
        </Button>
      )}

      <div className="space-y-3">
        {resources.length > 0 ? (
          resources.map(resource => (
            <div key={resource.id} className="bg-card p-3 rounded-md border">
              {editingResourceId === resource.id ? (
                <div className="space-y-3">
                  <Input
                    placeholder="URL do Recurso (obrigatório)"
                    value={editFormData.url}
                    onChange={(e) => setEditFormData(prev => ({ ...prev, url: e.target.value }))}
                  />
                  <Input
                    placeholder="Título (opcional)"
                    value={editFormData.title}
                    onChange={(e) => setEditFormData(prev => ({ ...prev, title: e.target.value }))}
                  />
                  <Textarea
                    placeholder="Descrição (opcional)"
                    value={editFormData.description}
                    onChange={(e) => setEditFormData(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                  />
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" onClick={onCancelEditing}><X className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" onClick={handleSaveEdit}><Save className="h-4 w-4 text-primary" /></Button>
                  </div>
                </div>
              ) : (
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <a href={resource.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline flex items-center gap-2 break-all">
                      {resource.title || resource.url}
                      <ExternalLink className="h-3 w-3 flex-shrink-0" />
                    </a>
                    {resource.description && <p className="text-sm text-muted-foreground mt-1">{resource.description}</p>}
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0" onClick={() => onStartEditing(resource)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0" onClick={() => onDeleteResource(resource.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))
        ) : (
          !isAdding && <p className="text-sm text-muted-foreground text-center py-4">Nenhum recurso adicionado para esta semana ainda.</p>
        )}
      </div>
    </div>
  );
};

export default memo(LearningResources);