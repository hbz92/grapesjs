import { useEffect, useRef, useCallback } from 'react';
import { Editor } from 'grapesjs';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import { debounce } from 'lodash';

export const useAutoSave = (editor: Editor | null, projectId: string) => {
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastSavedDataRef = useRef<string>('');

  const saveMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await axios.post(`/projects/${projectId}/save`, { data });
      return response.data;
    },
    onError: (error) => {
      console.error('Auto-save error:', error);
    },
  });

  const saveProject = useCallback(
    debounce(async () => {
      if (!editor || !projectId) return;

      try {
        const projectData = editor.getProjectData();
        const dataString = JSON.stringify(projectData);
        
        // Only save if data has changed
        if (dataString !== lastSavedDataRef.current) {
          lastSavedDataRef.current = dataString;
          await saveMutation.mutateAsync(projectData);
        }
      } catch (error) {
        console.error('Save error:', error);
      }
    }, 2000), // Debounce for 2 seconds
    [editor, projectId]
  );

  useEffect(() => {
    if (!editor) return;

    // Listen to various change events
    const events = [
      'component:add',
      'component:remove',
      'component:update',
      'component:styleUpdate',
      'asset:add',
      'asset:remove',
      'asset:update',
    ];

    const handleChange = () => {
      saveProject();
    };

    events.forEach(event => {
      editor.on(event, handleChange);
    });

    // Save on keyboard shortcut (Ctrl/Cmd + S)
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        saveProject();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    // Cleanup
    return () => {
      events.forEach(event => {
        editor.off(event, handleChange);
      });
      document.removeEventListener('keydown', handleKeyDown);
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [editor, saveProject]);

  // Save before leaving the page
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (saveMutation.isPending) {
        e.preventDefault();
        e.returnValue = 'Des modifications sont en cours de sauvegarde. Voulez-vous vraiment quitter ?';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [saveMutation.isPending]);

  return {
    saveProject,
    isSaving: saveMutation.isPending,
    lastSaved: saveMutation.data?.updatedAt,
  };
};