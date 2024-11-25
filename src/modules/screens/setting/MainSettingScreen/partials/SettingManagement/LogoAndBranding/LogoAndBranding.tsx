import { Grid } from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';
import { useUploadImages } from 'apis/File/fileApi';
import {
  useEditBusinessCover,
  useEditBusinessProfile,
  useGetBusinessImages,
} from 'apis/settings/Business/business';
import { ChangeEvent, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { TFile } from 'types/common';
import useIsSmallScreen from './../../../../useIsSmallScreen';

import { BusinessSetupSideBar } from '../BusinessSetupSideBar/BusinessSetupSideBar';
import { LogoAndBrandingContent } from './LogoAndBrandingContent';

export const LogoAndBranding = () => {
  const isSmallScreen = useIsSmallScreen();
  // const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const { t } = useTranslation();
  const { businessImages } = useGetBusinessImages();
  const { editBusinessProfile } = useEditBusinessProfile();
  const { editBusinessCover } = useEditBusinessCover();

  const { mutateAsync: uploadFile, isLoading: uploadingFiles } =
    useUploadImages();
  const hiddenCoverInput = useRef<HTMLInputElement>(null);
  const hiddenLogoInput = useRef<HTMLInputElement>(null);

  const handleSelectLogo = () => {
    hiddenLogoInput.current?.click();
  };

  const handleSelectCover = () => {
    hiddenCoverInput.current?.click();
  };

  async function onImageChange(
    e: ChangeEvent<HTMLInputElement>,
    target: 'logo' | 'cover'
  ) {
    if (e.target.files) {
      const res = (await uploadFile([...e.target.files])) as {
        results: TFile[];
      };
      if (res) {
        if (target === 'cover') {
          await editBusinessCover(res.results[0].file);
        } else {
          await editBusinessProfile(res.results[0].file);
        }
      }
    }
  }

  return (
    <>
      <Grid
        container
        sx={{
          border: (theme) => `2px solid ${theme.palette.grey[300]}`,
          borderRadius: (theme) => theme.spacing(4.5),
          boxShadow: (theme) => theme.shadows[11],
          backgroundColor: (theme) => theme.palette.grey[100],
          overflow: 'hidden',
          mr: { lg: 3, xs: 2 },
          ml: { lg: 3, xs: 2 },
          width: 'auto',
          justifyContent: {
            xs: 'center',
            lg: 'start',
          },
        }}
      >
        <Grid item xl={2.5} lg={3} md={3} >
          <BusinessSetupSideBar isSmallScreen={isSmallScreen} />
        </Grid>
        {!isSmallScreen && (
          <LogoAndBrandingContent isSmallScreen={isSmallScreen} />
        )}
      </Grid>
    </>
  );
};
