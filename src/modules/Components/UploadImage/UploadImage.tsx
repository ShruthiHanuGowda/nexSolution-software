import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import UploadImages from '@flyksoft/design/components/formik/UploadImages';
import { Form, Formik } from 'formik';

interface ITextImageUploader {
  setImage: (url: string) => void;
}

export const TextImageUploader: React.FC<ITextImageUploader> = (props) => {
  const [images, setImages] = useState<File[]>([]);
  const hiddenFileInput = useRef(null);
  const { t } = useTranslation();
  useEffect(() => {
    if (images.length < 1) return;
    const newImageUrls: any[] = [];
    images.forEach((image) => newImageUrls.push(URL.createObjectURL(image)));
    props.setImage(newImageUrls);
  }, [images]);

  const handleClick = (event) => {
    hiddenFileInput.current.click();
  };

  function onImageChange(e: any) {
    setImages([...images, ...e.target.files]);
  }
  const initialValues = {
    images: [], // Assuming images is an array for multiple uploads
  };

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={(values) => {
        console.log(values);
      }}
    >
      <Typography
        sx={{
          color: (theme) => theme.palette.primary.main,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
          zIndex: 1,
        }}
        onClick={handleClick}
      >
        <Form>
          <UploadImages name='profile' title='Upload image' />
        </Form>
        {/* <UploadFile
          sx={{
            p: 0,
            m: 0,
            mr: 1,
            cursor: 'pointer',
          }}
        />
        {t('Upload image(s)')}
        <input
          id='fileInput'
          style={{
            display: 'none',
          }}
          ref={hiddenFileInput}
          type='file'
          onChange={onImageChange}
        /> */}
      </Typography>
    </Formik>
  );
};
