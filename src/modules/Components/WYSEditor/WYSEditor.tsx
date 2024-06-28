import JoditEditor from 'jodit-react';
import { useMemo, useState } from 'react';

export const WYSEditor = ({ placeholder, onChange, value }) => {
  const [content, setContent] = useState('');
  const config = {
    buttons: [
      'bold',
      'italic',
      'underline',
      'strikethrough',
      '|',
      'ul',
      'ol',
      '|',
      'center',
      'left',
      'right',
      'justify',
      '|',
      // 'link',
      // 'image',
    ],
    uploader: { insertImageAsBase64URI: true },
    removeButtons: ['brush', 'file'],
    showXPathInStatusbar: false,
    showCharsCounter: false,
    showWordsCounter: false,
    toolbarAdaptive: false,
  };
  return useMemo(
    () => (
      <JoditEditor
        value={value}
        config={config}
        onBlur={(newContent) => setContent(newContent)} // preferred to use only this option to update the content for performance reasons
        tabIndex={1}
        placeholder={placeholder}
        onChange={(value) => onChange(value)}
      />
    ),
    []
  );
};
