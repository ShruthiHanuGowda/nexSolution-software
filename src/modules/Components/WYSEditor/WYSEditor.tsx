import { useRef, useState } from 'react';
import JoditEditor from 'jodit-react';

export const WYSEditor = ({ placeholder, onChange }) => {
  const editor = useRef(null);
  const [content, setContent] = useState('');
  const joditButtons = ['bold', 'italic', 'link'];
  const toolbarConfig = {
    buttons: 'bold,italic,underline', // Specify the buttons you need
  };
  return (
    <JoditEditor
      ref={editor}
      value={content}
      config={{
        buttons: ['bold', 'italic', 'link', 'ul'],
        readonly: false,
        toolbarAdaptive: false,
      }}
      tabIndex={1}
      onBlur={(newContent) => setContent(newContent)}
      onChange={(value) => onChange(value)}
    />
  );
};
