import React, { useEffect, useRef } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-java';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-c';
import 'prismjs/components/prism-cpp';
import 'prismjs/components/prism-csharp';
import 'prismjs/components/prism-go';
import 'prismjs/components/prism-rust';
import 'prismjs/components/prism-sql';
import 'prismjs/components/prism-markup'; // HTML

const CodeEditor = ({ value, onChange, language }) => {
  const textareaRef = useRef(null);
  const preRef = useRef(null);

  useEffect(() => {
    if (preRef.current) {
      Prism.highlightElement(preRef.current);
    }
  }, [value, language]);

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      const newValue = value.substring(0, start) + '  ' + value.substring(end);
      onChange({ target: { value: newValue } });
      
      // Need a timeout to allow react to update the value before setting selection
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 2;
        }
      }, 0);
    }
  };

  const getLanguageClass = () => {
    const langMap = {
      html: 'language-html',
      javascript: 'language-javascript',
      python: 'language-python',
      java: 'language-java',
      css: 'language-css',
      cpp: 'language-cpp',
      csharp: 'language-csharp',
      go: 'language-go',
      rust: 'language-rust',
      sql: 'language-sql',
    };
    return langMap[language] || 'language-javascript';
  };

  return (
    <div className="relative border border-gray-300 rounded-xl overflow-hidden bg-gray-900 group">
      <textarea
        ref={textareaRef}
        value={value}
        onChange={onChange}
        onKeyDown={handleKeyDown}
        className="absolute inset-0 w-full h-full p-4 font-mono text-transparent bg-transparent outline-none resize-none caret-white whitespace-pre z-10"
        spellCheck="false"
      />
      <pre className="m-0 p-4 min-h-[300px] pointer-events-none w-full h-full whitespace-pre">
        <code ref={preRef} className={`${getLanguageClass()} block w-full h-full`}>
          {value || ' '}
        </code>
      </pre>
    </div>
  );
};

export default CodeEditor;
