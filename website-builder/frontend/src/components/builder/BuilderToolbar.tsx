import React from 'react';
import { Editor } from 'grapesjs';
import { 
  Save, 
  Download, 
  Eye, 
  Undo, 
  Redo, 
  Sparkles,
  ArrowLeft,
  Settings,
  Code,
  Smartphone,
  Tablet,
  Monitor
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface BuilderToolbarProps {
  editor: Editor | null;
  projectName: string;
  onSave: () => void;
  onExport: () => void;
  onPreview: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onToggleAI: () => void;
  isSaving: boolean;
}

const BuilderToolbar: React.FC<BuilderToolbarProps> = ({
  editor,
  projectName,
  onSave,
  onExport,
  onPreview,
  onUndo,
  onRedo,
  onToggleAI,
  isSaving,
}) => {
  const navigate = useNavigate();
  const [device, setDevice] = React.useState('desktop');

  const handleDeviceChange = (newDevice: string) => {
    setDevice(newDevice);
    editor?.setDevice(newDevice === 'desktop' ? 'Desktop' : newDevice === 'tablet' ? 'Tablet' : 'Mobile');
  };

  return (
    <div className="bg-gray-900 border-b border-gray-800 px-4 py-2">
      <div className="flex items-center justify-between">
        {/* Left section */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/projects')}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
            title="Retour aux projets"
          >
            <ArrowLeft className="w-5 h-5 text-gray-400" />
          </button>
          
          <h1 className="text-white font-medium">{projectName}</h1>
          
          {isSaving && (
            <span className="text-xs text-gray-500">Sauvegarde...</span>
          )}
        </div>

        {/* Center section - Device switcher */}
        <div className="flex items-center bg-gray-800 rounded-lg p-1">
          <button
            onClick={() => handleDeviceChange('desktop')}
            className={`p-2 rounded ${device === 'desktop' ? 'bg-primary-600 text-white' : 'text-gray-400 hover:text-white'}`}
            title="Bureau"
          >
            <Monitor className="w-5 h-5" />
          </button>
          <button
            onClick={() => handleDeviceChange('tablet')}
            className={`p-2 rounded ${device === 'tablet' ? 'bg-primary-600 text-white' : 'text-gray-400 hover:text-white'}`}
            title="Tablette"
          >
            <Tablet className="w-5 h-5" />
          </button>
          <button
            onClick={() => handleDeviceChange('mobile')}
            className={`p-2 rounded ${device === 'mobile' ? 'bg-primary-600 text-white' : 'text-gray-400 hover:text-white'}`}
            title="Mobile"
          >
            <Smartphone className="w-5 h-5" />
          </button>
        </div>

        {/* Right section */}
        <div className="flex items-center space-x-2">
          <button
            onClick={onUndo}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white"
            title="Annuler (Ctrl+Z)"
          >
            <Undo className="w-5 h-5" />
          </button>
          
          <button
            onClick={onRedo}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white"
            title="Rétablir (Ctrl+Y)"
          >
            <Redo className="w-5 h-5" />
          </button>
          
          <div className="w-px h-6 bg-gray-700" />
          
          <button
            onClick={onToggleAI}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-purple-400 hover:text-purple-300"
            title="Assistant AI"
          >
            <Sparkles className="w-5 h-5" />
          </button>
          
          <button
            onClick={onPreview}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white"
            title="Aperçu"
          >
            <Eye className="w-5 h-5" />
          </button>
          
          <button
            onClick={() => editor?.runCommand('sw-visibility')}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white"
            title="Voir le code"
          >
            <Code className="w-5 h-5" />
          </button>
          
          <button
            onClick={onExport}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white"
            title="Exporter"
          >
            <Download className="w-5 h-5" />
          </button>
          
          <button
            onClick={onSave}
            disabled={isSaving}
            className="flex items-center space-x-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 rounded-lg transition-colors text-white disabled:opacity-50"
            title="Sauvegarder (Ctrl+S)"
          >
            <Save className="w-4 h-4" />
            <span>Sauvegarder</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BuilderToolbar;