import React, { useEffect, useState } from 'react';
import { ListTree } from 'lucide-react';

export const TableOfContents = ({ content }) => {
  const [headings, setHeadings] = useState([]);

  useEffect(() => {
    if (!content) return;

    // Parse h2 and h3 elements from HTML content string
    const parser = new DOMParser();
    const doc = parser.parseFromString(content, 'text/html');
    const headingElements = doc.querySelectorAll('h2, h3');

    const items = Array.from(headingElements).map((el, index) => ({
      id: `heading-${index}`,
      text: el.textContent,
      level: el.tagName.toLowerCase()
    }));

    setHeadings(items);
  }, [content]);

  if (headings.length === 0) return null;

  return (
    <div className="glass-panel p-5 rounded-2xl sticky top-28 space-y-3">
      <div className="flex items-center gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
        <ListTree className="w-4 h-4 text-indigo-500" />
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">Table of Contents</h4>
      </div>

      <nav className="space-y-1 text-xs">
        {headings.map((item) => (
          <a
            key={item.id}
            href={`#${item.text.toLowerCase().replace(/\s+/g, '-')}`}
            onClick={(e) => {
              e.preventDefault();
              const target = Array.from(document.querySelectorAll('h2, h3')).find(
                (h) => h.textContent === item.text
              );
              if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className={`block py-1 px-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-indigo-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ${
              item.level === 'h3' ? 'pl-4' : 'font-semibold'
            }`}
          >
            {item.text}
          </a>
        ))}
      </nav>
    </div>
  );
};
