import { useState, useRef, useEffect } from 'react';
import {
  Button,
  Box,
  Grid
} from '@flyksoft/design/components';
import { AddBottomButton } from '@flyksoft/modules/Components';
import { Photo } from './partials/Photo/Photo';

export const Photos = () => {
  const inputRef = useRef(null);
  const [images, setImages] = useState<File[]>([]);
  const [imageURLs, setImageURLs] = useState<string[]>([]);

  const handleClick = () => {
    inputRef.current.click();
  };

  useEffect(() => {
    if (images.length < 1) return;
    const newImageUrls: any[] = [];
    images.forEach((image) => newImageUrls.push(URL.createObjectURL(image)));
    setImageURLs(newImageUrls);
  }, [images]);


  function onImageChange(e: any) {
    setImages([...images, ...e.target.files]);
  }

  const handlePictureDelete = (link: string) => {
    let newImagesUrls: any[] = [];
    newImagesUrls = imageURLs.filter((image) => {
      return image !== link;
    });
    setImageURLs(newImagesUrls);
  };

  return (
    <Grid container
      sx={{
        backgroundColor: (theme: any) => theme.palette.grey[100],
        overflow: 'hidden',
        mr: { lg: 3, xs: 2 },
        ml: { lg: 3, xs: 2 },
        width: 'auto',
      }}>
      <Grid mt={2} container gap={2}>
        {
          imageURLs.map((src) => (
            <Photo src={src} handleDelete={handlePictureDelete} />
          ))
        }
      </Grid>
      <Grid lg={12} my={2} item sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'end' }}>
        <AddBottomButton onclick={handleClick} />
        <input
          type='file'
          ref={inputRef}
          style={{ display: 'none' }}
          accept='image/*'
          onChange={(e) => onImageChange(e)}
        />
      </Grid>
    </Grid>
  )
}