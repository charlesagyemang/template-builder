'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useBuilderStore } from '@/stores/builder-store';
import { EmailTemplate } from '@/types/component';
import { Save, FolderOpen, Trash2 } from 'lucide-react';
import { Card } from '@/components/ui/card';

export function TemplateManager() {
  const [templates, setTemplates] = useState<EmailTemplate[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [templateName, setTemplateName] = useState('');
  const template = useBuilderStore((state) => state.template);
  const setTemplate = useBuilderStore((state) => state.setTemplate);

  useEffect(() => {
    loadTemplates();
  }, []);

  const loadTemplates = async () => {
    try {
      const response = await fetch('/api/templates');
      if (response.ok) {
        const data = await response.json();
        setTemplates(data.templates || []);
      }
    } catch (error) {
      console.error('Failed to load templates:', error);
    }
  };

  const handleSave = async () => {
    if (!templateName.trim()) {
      alert('Please enter a template name');
      return;
    }

    try {
      const response = await fetch('/api/templates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          template: {
            ...template,
            name: templateName,
          },
        }),
      });

      if (response.ok) {
        alert('Template saved successfully!');
        setTemplateName('');
        loadTemplates();
      } else {
        alert('Failed to save template');
      }
    } catch (error) {
      console.error('Failed to save template:', error);
      alert('Failed to save template');
    }
  };

  const handleLoad = async (templateId: string) => {
    try {
      const response = await fetch('/api/templates');
      if (response.ok) {
        const data = await response.json();
        const foundTemplate = data.templates.find((t: EmailTemplate) => t.id === templateId);
        if (foundTemplate) {
          setTemplate(foundTemplate);
          setIsOpen(false);
        }
      }
    } catch (error) {
      console.error('Failed to load template:', error);
      alert('Failed to load template');
    }
  };

  const handleDelete = async (templateId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm('Are you sure you want to delete this template?')) {
      return;
    }

    try {
      const response = await fetch(`/api/templates?id=${templateId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        loadTemplates();
      } else {
        alert('Failed to delete template');
      }
    } catch (error) {
      console.error('Failed to delete template:', error);
      alert('Failed to delete template');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <FolderOpen className="mr-2 h-4 w-4" />
          Templates
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Template Manager</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label>Template Name</Label>
            <div className="flex gap-2 mt-2">
              <Input
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                placeholder="Enter template name"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleSave();
                  }
                }}
              />
              <Button onClick={handleSave}>
                <Save className="mr-2 h-4 w-4" />
                Save Current
              </Button>
            </div>
          </div>
          <div>
            <Label className="mb-2 block">Saved Templates</Label>
            {templates.length === 0 ? (
              <p className="text-sm text-gray-500">No saved templates</p>
            ) : (
              <div className="space-y-2">
                {templates.map((t) => (
                  <Card
                    key={t.id}
                    className="p-4 cursor-pointer hover:bg-gray-50"
                    onClick={() => handleLoad(t.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">{t.name || 'Untitled'}</h3>
                        <p className="text-xs text-gray-500">
                          {t.updatedAt
                            ? new Date(t.updatedAt).toLocaleDateString()
                            : 'No date'}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => handleDelete(t.id, e)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

