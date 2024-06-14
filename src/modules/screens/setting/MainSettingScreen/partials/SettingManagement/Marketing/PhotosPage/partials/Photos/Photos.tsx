import {
  Grid
} from '@flyksoft/design/components';
import { AddBottomButton } from '@flyksoft/modules/Components';
import { useCreatePhotoCampaign, useGetPhotos } from 'apis/settings/Marketing/Marketing';
import { useEffect, useRef, useState } from 'react';
import { Photo } from './partials/Photo/Photo';
export const Photos = () => {
  const inputRef = useRef(null);
  const [images, setImages] = useState<File[]>([]);
  const [imageURLs, setImageURLs] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const { handleCreatePhoto, isLoading, isSuccess } = useCreatePhotoCampaign();
  const { data: allPhotos, isLoading: allPhotosIsLoading } = useGetPhotos(page);
  console.log('allPhotos: ', allPhotos);
  const handleClick = () => {
    inputRef.current.click();
  };

  useEffect(() => {
    if (images.length < 1) return;
    const newImageUrls: any[] = [];
    images.forEach((image) => newImageUrls.push(URL.createObjectURL(image)));
    setImageURLs(newImageUrls);
  }, [images]);

  const onImageChange = async (e: any) => {
    console.log('e.target.files: ', e.target.files[0]);
    // setImages([...images, ...e.target.files]);
    const newImages = {
      file: e.target.files[0],
      url: URL.createObjectURL(e.target.files[0]),
    };
    let result = await handleCreatePhoto(newImages.file);
    console.log('result: ', result);
  };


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
          allPhotos?.results?.map((pht) => (
            <Photo src={pht.image} handleDelete={handlePictureDelete} />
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
          multiple={false}
        />
      </Grid>
    </Grid>
  )
}