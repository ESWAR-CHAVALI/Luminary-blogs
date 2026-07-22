import React from 'react';
import { X, Copy, Twitter, Linkedin, Facebook, Check } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const ShareModal = ({ isOpen, onClose, title, url }) => {
  const { showToast } = useToast();
  const [copied, setCopied] = React.useState(false);

  if (!isOpen) return null;

  const currentUrl = url || window.location.href;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    showToast('Link copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 3000);
  };

  const shareTwitter = () => {
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(currentUrl)}`, '_blank');
  };

  const shareLinkedin = () => {
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`, '_blank');
  };

  const shareFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="glass-panel w-full max-w-md rounded-3xl p-6 relative space-y-6 shadow-2xl border border-slate-700">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Share Article</h3>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Social Share Grid */}
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={shareTwitter}
            className="p-4 rounded-2xl bg-slate-800/80 hover:bg-sky-600/20 hover:border-sky-500 border border-slate-700 text-slate-200 flex flex-col items-center gap-2 transition-all"
          >
            <Twitter className="w-6 h-6 text-sky-400" />
            <span className="text-xs font-semibold">Twitter</span>
          </button>

          <button
            onClick={shareLinkedin}
            className="p-4 rounded-2xl bg-slate-800/80 hover:bg-blue-600/20 hover:border-blue-500 border border-slate-700 text-slate-200 flex flex-col items-center gap-2 transition-all"
          >
            <Linkedin className="w-6 h-6 text-blue-400" />
            <span className="text-xs font-semibold">LinkedIn</span>
          </button>

          <button
            onClick={shareFacebook}
            className="p-4 rounded-2xl bg-slate-800/80 hover:bg-indigo-600/20 hover:border-indigo-500 border border-slate-700 text-slate-200 flex flex-col items-center gap-2 transition-all"
          >
            <Facebook className="w-6 h-6 text-indigo-400" />
            <span className="text-xs font-semibold">Facebook</span>
          </button>
        </div>

        {/* Copy Link Input Box */}
        <div className="space-y-2">
          <label className="text-xs font-medium text-slate-400">Article Link</label>
          <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-900 border border-slate-800">
            <input
              type="text"
              readOnly
              value={currentUrl}
              className="w-full bg-transparent text-xs text-slate-300 focus:outline-none px-2"
            />
            <button
              onClick={copyToClipboard}
              className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
