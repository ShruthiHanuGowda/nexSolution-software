import {
  Grid
} from '@flyksoft/design/components';
import { AddBottomButton } from '@flyksoft/modules/Components';
import { Skeleton } from '@mui/material';
import { useCreatePhotoCampaign, useDeletePhoto, useGetPhotos } from 'apis/settings/Marketing/Marketing';
import { useEffect, useRef, useState } from 'react';
import { Photo } from './partials/Photo/Photo';

export const Photos = () => {
  const inputRef = useRef(null);
  const [images, setImages] = useState<File[]>([]);
  const [imageURLs, setImageURLs] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const { handleCreatePhoto, isLoading, isSuccess } = useCreatePhotoCampaign();
  const { data: allPhotos, isLoading: allPhotosIsLoading } = useGetPhotos(page);
  const { deletePhotoHandler, isLoading: deletePhotoIsLoading, isSuccess: deleteIsSuccess } = useDeletePhoto();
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
    const newImages = {
      file: e.target.files[0],
      url: URL.createObjectURL(e.target.files[0]),
    };
    let result = await handleCreatePhoto(newImages.file);
  };


  const handlePictureDelete = (photoID: string) => {
    console.log('photoID: ', photoID);
    deletePhotoHandler(photoID);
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
      {allPhotosIsLoading || isLoading || deletePhotoIsLoading ? Array.from({ length: allPhotos?.results.length + 1 }, (_, index) => index).fill(null)?.map((skl) => {
        return (<Grid item lg={3}>
          <Skeleton width={200} height={200} />
        </Grid>)
      }) :
        <>
          <Grid mt={2} container gap={2}>
            {
              allPhotos?.results?.map((pht) => (
                <Grid item lg={2} m={.5}>
                  <Photo src={pht.image} handleDelete={() => handlePictureDelete(pht.id)} />
                </Grid>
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
        </>
      }
    </Grid>
  )
}