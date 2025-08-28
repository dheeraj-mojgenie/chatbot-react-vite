import React, { useState, useEffect } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

// Suppress Quill.js DOMNodeInserted deprecation warning
const originalAddEventListener = Element.prototype.addEventListener;
Element.prototype.addEventListener = function suppressDeprecatedEvents(type, listener, options) {
  if (type === 'DOMNodeInserted') {
    // Suppress the deprecated DOMNodeInserted event listener
    return undefined;
  }
  return originalAddEventListener.call(this, type, listener, options);
};

function CustomTextEditor({ initialValue, onChange }) {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    if (initialValue) {
      setValue(initialValue);
    }
  }, [initialValue]);

  const handleChange = (content) => {
    setValue(content);
    if (onChange) {
      onChange(content);
    }
  };

  const modules = {
    toolbar: [
      ['bold', 'italic', 'underline', 'strike'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      [{ direction: 'rtl' }],
      [{ align: [] }],
    ],
  };

  const formats = [
    'bold',
    'italic',
    'underline',
    'strike',
    'list',
    'bullet',
    'indent',
    'direction',
    'align',
  ];

  return <ReactQuill value={value} onChange={handleChange} modules={modules} formats={formats} />;
}

export default CustomTextEditor;
