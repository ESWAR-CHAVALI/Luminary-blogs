import React, { useState } from 'react';
import {
  Bold,
  Italic,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Code,
  Quote,
  Link as LinkIcon,
  Image as ImageIcon,
  Table as TableIcon,
  Eye,
  Edit3
} from 'lucide-react';

export const RichTextEditor = ({ content, onChange }) => {
  const [mode, setMode] = useState('write'); // 'write' | 'preview'

  const insertTag = (prefix, suffix = '') => {
    const textarea = document.getElementById('luminary-editor-textarea');
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = content.substring(start, end) || 'Sample text';
    const newContent = content.substring(0, start) + prefix + selectedText + suffix + content.substring(end);
    onChange(newContent);
  };

  const handleInsertLink = () => {
    const url = prompt('Enter hyperlink URL:', 'https://');
    if (url) {
      insertTag(`<a href="${url}" target="_blank" rel="noopener noreferrer">`, '</a>');
    }
  };

  const handleInsertImage = () => {
    const url = prompt('Enter Image URL:', 'https://images.unsplash.com/photo-1499750310107-5fef28a66643');
    if (url) {
      const imgTag = `<img src="${url}" alt="Blog Image" class="w-full rounded-2xl shadow-lg my-6" />`;
      onChange(content + '\n' + imgTag + '\n');
    }
  };

  const handleInsertTable = () => {
    const tableSnippet = `
<table class="w-full my-6 border-collapse border border-slate-700 text-left text-sm">
  <thead>
    <tr class="bg-slate-800 text-white">
      <th class="p-3 border border-slate-700">Feature</th>
      <th class="p-3 border border-slate-700">Specification</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td class="p-3 border border-slate-700">Architecture</td>
      <td class="p-3 border border-slate-700">Microservices</td>
    </tr>
  </tbody>
</table>
`;
    onChange(content + '\n' + tableSnippet + '\n');
  };

  return (
    <div className="glass-panel rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
      {/* Editor Header Toolbar */}
      <div className="bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-3 flex flex-wrap items-center justify-between gap-2">
        
        {/* Formatting Buttons */}
        <div className="flex items-center gap-1 flex-wrap">
          <button
            type="button"
            onClick={() => insertTag('<strong>', '</strong>')}
            className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
            title="Bold"
          >
            <Bold className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => insertTag('<em>', '</em>')}
            className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
            title="Italic"
          >
            <Italic className="w-4 h-4" />
          </button>

          <div className="h-5 w-px bg-slate-300 dark:bg-slate-700 mx-1" />

          <button
            type="button"
            onClick={() => insertTag('<h2>', '</h2>')}
            className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
            title="Heading 2"
          >
            <Heading2 className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => insertTag('<h3>', '</h3>')}
            className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
            title="Heading 3"
          >
            <Heading3 className="w-4 h-4" />
          </button>

          <div className="h-5 w-px bg-slate-300 dark:bg-slate-700 mx-1" />

          <button
            type="button"
            onClick={() => insertTag('<ul>\n  <li>', '</li>\n</ul>')}
            className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
            title="Bullet List"
          >
            <List className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => insertTag('<ol>\n  <li>', '</li>\n</ol>')}
            className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
            title="Numbered List"
          >
            <ListOrdered className="w-4 h-4" />
          </button>

          <div className="h-5 w-px bg-slate-300 dark:bg-slate-700 mx-1" />

          <button
            type="button"
            onClick={() => insertTag('<pre><code>', '</code></pre>')}
            className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
            title="Code Block"
          >
            <Code className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => insertTag('<blockquote>"', '"</blockquote>')}
            className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
            title="Blockquote"
          >
            <Quote className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleInsertLink}
            className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
            title="Insert Link"
          >
            <LinkIcon className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleInsertImage}
            className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
            title="Insert Image"
          >
            <ImageIcon className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleInsertTable}
            className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
            title="Insert Table"
          >
            <TableIcon className="w-4 h-4" />
          </button>
        </div>

        {/* View Mode Toggle (Write / Preview) */}
        <div className="flex items-center gap-1 bg-slate-200 dark:bg-slate-800 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setMode('write')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors ${
              mode === 'write'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-white'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Write</span>
          </button>

          <button
            type="button"
            onClick={() => setMode('preview')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors ${
              mode === 'preview'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Preview</span>
          </button>
        </div>

      </div>

      {/* Editor Body */}
      {mode === 'write' ? (
        <textarea
          id="luminary-editor-textarea"
          value={content}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Start writing your masterpiece... Supports HTML & Rich formatting."
          rows={16}
          className="w-full p-5 bg-transparent text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none resize-y font-mono text-sm leading-relaxed"
        />
      ) : (
        <div
          className="p-6 prose dark:prose-invert max-w-none min-h-[380px] bg-slate-50/50 dark:bg-slate-900/30 font-serif leading-relaxed"
          dangerouslySetInnerHTML={{ __html: content || '<p class="text-slate-400 italic">Nothing to preview yet...</p>' }}
        />
      )}
    </div>
  );
};
