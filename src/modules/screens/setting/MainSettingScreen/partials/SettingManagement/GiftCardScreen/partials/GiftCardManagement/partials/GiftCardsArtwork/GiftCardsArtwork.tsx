import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@mui/system';
import { useUploadImages } from 'apis/File/fileApi';
import {
  useAllGiftCardsArtwork,
  useCreateGiftCardArtwork,
  usedeleteeGiftCardArtwork,
} from 'apis/settings/artwork/useArtwork';
import { useSetAtom } from 'jotai';

import { Body2, Typography } from '@flyksoft/design/components';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { DeleteSvg } from '@flyksoft/icons/svg';
import { UploadFile } from '@flyksoft/icons/svg/common/UploadFile';
import AlertModal from '@flyksoft/modules/Components/Share/AlertModal';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

const GiftCardsArtwork = () => {
  const theme = useTheme();
  const { data } = useAllGiftCardsArtwork();
  const setAlert = useSetAtom(alertAtom);
  const [canDelete, setCanDelet] = useState({
    showModal: false,
    artworkId: '',
  });
  const uploadImages = useUploadImages();
  const { handleCreateNewGiftCardArtwork, isLoading } =
    useCreateGiftCardArtwork();
  const { handleDeleteGiftCardArtwork } = usedeleteeGiftCardArtwork();
  const hiddenFileInput = useRef<HTMLInputElement>(null);
  const { t } = useTranslation();
  useEffect(() => {
    if (uploadImages?.data) {
      const result: { results?: any[] } = uploadImages?.data;
      result.results && handleCreateNewGiftCardArtwork(result.results[0].file);
    }
  }, [uploadImages?.data]);

  if (isLoading) {
    return <Loading></Loading>;
  }
  return (
    <>
      {canDelete.showModal && (
        <AlertModal
          body={t('Are you sure you want to delete the artwork?')}
          title={t('Delete Gift Card Artwork')}
          submitText={t('delete')}
          cancelText={t('cancel')}
          onSubmit={() => {
            try {
              handleDeleteGiftCardArtwork(canDelete.artworkId);
              setCanDelet({ artworkId: '', showModal: false });
            } catch (error) {}
          }}
          onCancel={() => {
            setCanDelet({ artworkId: '', showModal: false });
          }}
          isOpen={true}
          onClose={() => setCanDelet({ artworkId: '', showModal: false })}
        ></AlertModal>
      )}
      <Grid container px={3} pb={0} direction={'column'}>
        <Grid item>
          <Body2 mt={4} fontSize={20} fontWeight={600}>
            {t('Artwork')}
          </Body2>
        </Grid>
        <Grid item mt={4} mb={4}>
          <Grid
            container
            p={2}
            // lg={8}
            width={'100%'}
            sx={{
              borderRadius: (theme: any) => theme.spacing(2.5),
              border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
              backgroundColor: (theme: any) => theme.palette.background.paper,
              width: '100%', // Default width for larger screens
              maxWidth: '100%',
              [theme.breakpoints.down('sm')]: {
                width: 'auto', // Set width to auto for screens under 800px
              },
              height: 'fit-content',
            }}
            direction='column'
          >
            <Grid item>
              <Body2 fontWeight={600} fontSize={20} mt={2}>
                {t('Selected Artwork')}
              </Body2>
            </Grid>
            <Grid>
              <Body2
                fontWeight={500}
                sx={{ color: '#808080' }}
                fontSize={15}
                mt={3}
              >
                {t(
                  'Select a design that is shown on the online sales page and included in the email message for the digital gift card.'
                )}
              </Body2>
            </Grid>
            <Grid container my={3} gap={2} display={'flex'}>
              {data?.statics.map((artworkStatic) => {
                return (
                  <Grid item>
                    <img
                      src={artworkStatic.url}
                      style={{
                        width: '250px',
                        height: '150px',
                      }}
                    />
                  </Grid>
                );
              })}
              {data?.artworks.map((artwork) => {
                return (
                  <Grid item position={'relative'}>
                    <Box
                      onClick={() => {
                        setCanDelet({ showModal: true, artworkId: artwork.id });
                      }}
                      position={'absolute'}
                      top={'-7px'}
                      right={'-7px'}
                      bgcolor={'white'}
                      p={'5px'}
                      borderRadius={'50%'}
                      border={'1px solid #E0E0E0'}
                      display={'flex'}
                      justifyContent={'center'}
                      alignItems={'center'}
                    >
                      <DeleteSvg sx={{ width: '16px', height: '16px' }} />
                    </Box>

                    <img
                      src={artwork.url}
                      style={{
                        width: '250px',
                        height: '150px',
                      }}
                    />
                  </Grid>
                );
              })}
            </Grid>
            <Grid item>
              <Typography
                sx={{
                  color: (theme) => theme.palette.primary.main,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  position: 'relative',
                  zIndex: 1,
                }}
                onClick={() => {
                  hiddenFileInput?.current?.click();
                }}
              >
                <UploadFile
                  sx={{
                    p: 0,
                    m: 0,
                    mr: 1,
                    cursor: 'pointer',
                  }}
                />
                {t('Upload your own design')}
                <input
                  id='fileInput'
                  style={{
                    display: 'none',
                  }}
                  ref={hiddenFileInput}
                  type='file'
                  onChange={(e) => {
                    if (e.target.files) {
                      const targetFile = e.target.files[0];
                      const newImages = {
                        file: targetFile,
                        url: URL.createObjectURL(targetFile),
                      };
                      try {
                        uploadImages.mutate([newImages.file]);
                        setAlert({
                          open: true,
                          message: 'Image upload successfuly!',
                          severity: 'success',
                        });
                      } catch (error) {
                        setAlert({
                          open: true,
                          message: String(error),
                          severity: 'error',
                        });
                      }
                    }
                  }}
                />
              </Typography>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};
export default GiftCardsArtwork;  
