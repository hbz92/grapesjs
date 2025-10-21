import React, { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import grapesjs, { Editor } from 'grapesjs';
import 'grapesjs/dist/css/grapes.min.css';
import websitePlugin from 'grapesjs-preset-webpage';
import basicBlocksPlugin from 'grapesjs-blocks-basic';
import formsPlugin from 'grapesjs-plugin-forms';
import navbarPlugin from 'grapesjs-navbar';
import countdownPlugin from 'grapesjs-component-countdown';
import tabsPlugin from 'grapesjs-tabs';
import customCodePlugin from 'grapesjs-custom-code';
import tooltipPlugin from 'grapesjs-tooltip';
import flexboxPlugin from 'grapesjs-blocks-flexbox';
import styleGradientPlugin from 'grapesjs-style-gradient';

import { useProject } from '../hooks/useProject';
import { useAutoSave } from '../hooks/useAutoSave';
import BuilderToolbar from '../components/builder/BuilderToolbar';
import BuilderSidebar from '../components/builder/BuilderSidebar';
import AIAssistant from '../components/builder/AIAssistant';
import toast from 'react-hot-toast';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const Builder: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const editorRef = useRef<HTMLDivElement>(null);
  const [editor, setEditor] = useState<Editor | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  const { project, isLoading, error, updateProject } = useProject(projectId!);
  const { saveProject } = useAutoSave(editor, projectId!);

  useEffect(() => {
    if (!editorRef.current || !project) return;

    // Initialize GrapesJS
    const editorInstance = grapesjs.init({
      container: editorRef.current,
      height: '100vh',
      width: 'auto',
      storageManager: false, // We handle storage ourselves
      
      plugins: [
        websitePlugin,
        basicBlocksPlugin,
        formsPlugin,
        countdownPlugin,
        tabsPlugin,
        customCodePlugin,
        flexboxPlugin,
        styleGradientPlugin,
      ],
      
      pluginsOpts: {
        [websitePlugin]: {
          blocks: ['link-block', 'quote', 'text-basic'],
        },
        [basicBlocksPlugin]: {
          blocks: ['column1', 'column2', 'column3', 'column3-7', 'text', 'link', 'image', 'video'],
          flexGrid: true,
        },
        [formsPlugin]: {
          blocks: ['form', 'input', 'textarea', 'select', 'button', 'label', 'checkbox', 'radio'],
        },
      },
      
      canvas: {
        styles: [
          'https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css',
        ],
        scripts: [],
      },
      
      deviceManager: {
        devices: [
          {
            name: 'Desktop',
            width: '',
          },
          {
            name: 'Tablet',
            width: '768px',
            widthMedia: '992px',
          },
          {
            name: 'Mobile',
            width: '320px',
            widthMedia: '480px',
          },
        ],
      },
      
      panels: {
        defaults: [
          {
            id: 'panel-devices',
            el: '.panel__devices',
            buttons: [
              {
                id: 'device-desktop',
                label: '<i class="fa fa-desktop"></i>',
                command: 'set-device-desktop',
                active: true,
                togglable: false,
              },
              {
                id: 'device-tablet',
                label: '<i class="fa fa-tablet"></i>',
                command: 'set-device-tablet',
                togglable: false,
              },
              {
                id: 'device-mobile',
                label: '<i class="fa fa-mobile"></i>',
                command: 'set-device-mobile',
                togglable: false,
              },
            ],
          },
        ],
      },
      
      styleManager: {
        appendTo: '.styles-container',
        sectors: [
          {
            name: 'General',
            open: false,
            buildProps: ['float', 'display', 'position', 'top', 'right', 'left', 'bottom'],
          },
          {
            name: 'Dimension',
            open: false,
            buildProps: ['width', 'height', 'max-width', 'min-height', 'margin', 'padding'],
          },
          {
            name: 'Typography',
            open: false,
            buildProps: ['font-family', 'font-size', 'font-weight', 'letter-spacing', 'color', 'line-height', 'text-align', 'text-decoration', 'text-shadow'],
          },
          {
            name: 'Decorations',
            open: false,
            buildProps: ['background-color', 'background-image', 'background-repeat', 'background-position', 'background-attachment', 'background-size', 'border-radius', 'border', 'box-shadow'],
          },
          {
            name: 'Extra',
            open: false,
            buildProps: ['opacity', 'transition', 'transform', 'filter', 'backdrop-filter'],
          },
        ],
      },
      
      layerManager: {
        appendTo: '.layers-container',
      },
      
      traitManager: {
        appendTo: '.traits-container',
      },
      
      blockManager: {
        appendTo: '.blocks',
      },
      
      assetManager: {
        upload: false,
        uploadText: 'Glissez les fichiers ici ou cliquez pour uploader',
        addBtnText: 'Ajouter une image',
        assets: project.data?.assets || [],
      },
    });

    // Load project data if exists
    if (project.data?.pages?.[0]?.frames?.[0]) {
      editorInstance.loadProjectData(project.data);
    }

    // Add custom commands
    editorInstance.Commands.add('set-device-desktop', {
      run: (editor) => editor.setDevice('Desktop'),
    });
    
    editorInstance.Commands.add('set-device-tablet', {
      run: (editor) => editor.setDevice('Tablet'),
    });
    
    editorInstance.Commands.add('set-device-mobile', {
      run: (editor) => editor.setDevice('Mobile'),
    });

    // Add undo/redo commands
    editorInstance.Commands.add('undo', {
      run: (editor) => editor.UndoManager.undo(),
    });
    
    editorInstance.Commands.add('redo', {
      run: (editor) => editor.UndoManager.redo(),
    });

    // Add save command
    editorInstance.Commands.add('save-project', {
      run: async (editor) => {
        setIsSaving(true);
        try {
          const projectData = editor.getProjectData();
          await updateProject({
            data: projectData,
            settings: project.settings,
          });
          toast.success('Projet sauvegardé !');
        } catch (error) {
          toast.error('Erreur lors de la sauvegarde');
          console.error('Save error:', error);
        } finally {
          setIsSaving(false);
        }
      },
    });

    // Add export command
    editorInstance.Commands.add('export-code', {
      run: (editor) => {
        const html = editor.getHtml();
        const css = editor.getCss();
        const js = editor.getJs();
        
        // Create a complete HTML file
        const fullHtml = `
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${project.name}</title>
    <style>
        ${css}
    </style>
</head>
<body>
    ${html}
    <script>
        ${js}
    </script>
</body>
</html>`;
        
        // Download the file
        const blob = new Blob([fullHtml], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${project.name}.html`;
        a.click();
        URL.revokeObjectURL(url);
        
        toast.success('Code exporté !');
      },
    });

    // Listen to changes for auto-save
    editorInstance.on('change:canvas', () => {
      if (!isSaving) {
        saveProject();
      }
    });

    setEditor(editorInstance);
    setLoading(false);

    return () => {
      editorInstance.destroy();
    };
  }, [project, projectId]);

  if (isLoading || loading) {
    return <LoadingSpinner fullScreen />;
  }

  if (error) {
    toast.error('Erreur lors du chargement du projet');
    navigate('/projects');
    return null;
  }

  return (
    <div className="h-screen flex flex-col bg-gray-900">
      {/* Toolbar */}
      <BuilderToolbar
        editor={editor}
        projectName={project?.name || ''}
        onSave={() => editor?.runCommand('save-project')}
        onExport={() => editor?.runCommand('export-code')}
        onPreview={() => {
          const preview = !editor?.getConfig().preview;
          editor?.setConfig({ preview });
          toast.success(preview ? 'Mode preview activé' : 'Mode edition activé');
        }}
        onUndo={() => editor?.runCommand('undo')}
        onRedo={() => editor?.runCommand('redo')}
        onToggleAI={() => setShowAIAssistant(!showAIAssistant)}
        isSaving={isSaving}
      />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <BuilderSidebar editor={editor} />
        
        {/* Canvas */}
        <div className="flex-1 relative">
          <div ref={editorRef} className="h-full" />
        </div>
        
        {/* AI Assistant */}
        {showAIAssistant && (
          <AIAssistant
            editor={editor}
            onClose={() => setShowAIAssistant(false)}
          />
        )}
      </div>
    </div>
  );
};

export default Builder;