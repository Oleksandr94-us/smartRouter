
import React from 'react';
import { X, Sparkles, Loader2 } from 'lucide-react';

interface AiHelpModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content: string;
  isLoading: boolean;
}

export const AiHelpModal: React.FC<AiHelpModalProps> = ({ isOpen, onClose, title, content, isLoading }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="bg-blue-600 p-6 flex justify-between items-center text-white">
          <div className="flex items-center gap-2">
            <Sparkles className="animate-pulse" size={24} />
            <h3 className="text-xl font-semibold">Помічник ШІ: {title}</h3>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>
        <div className="p-8">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12 gap-4">
              <Loader2 className="animate-spin text-blue-600" size={48} />
              <p className="text-slate-500 font-medium italic">Думаю, як пояснити це простіше...</p>
            </div>
          ) : (
            <div className="prose prose-slate max-h-[60vh] overflow-y-auto pr-2">
              <p className="text-lg leading-relaxed text-slate-700 whitespace-pre-wrap">
                {content}
              </p>
            </div>
          )}
          <div className="mt-8 flex justify-end">
            <button 
              onClick={onClose}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-2 rounded-xl font-medium transition-colors"
            >
              Зрозуміло!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
