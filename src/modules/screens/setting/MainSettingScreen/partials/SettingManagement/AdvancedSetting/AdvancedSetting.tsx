import {
  Grid
} from '@flyksoft/design/components/importer';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { BusinessSetupSideBar } from '../BusinessSetupSideBar/BusinessSetupSideBar';
import useIsSmallScreen from './../../../../useIsSmallScreen';
import { AdvancedSettingContent } from './AdvancedSettingContent';

export const AdvancedSetting = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const navigate = useNavigate();
  const [enableOwnerShip, setEnableOwnerShip] = useState(false);
  const [en, setEn] = useState(false);
  const { t } = useTranslation();
  const isSmallScreen = useIsSmallScreen();
  return (
    <>
      <Grid
        container
        sx={{
          border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
          borderRadius: (theme: any) => theme.spacing(4.5),
          boxShadow: (theme: any) => theme.shadows[11],
          backgroundColor: (theme: any) => theme.palette.grey[100],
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
        <Grid item xl={2.5} lg={3} md={3}>
          <BusinessSetupSideBar isSmallScreen={isSmallScreen} />
        </Grid>

        {!isSmallScreen && (
          <AdvancedSettingContent isSmallScreen={isSmallScreen} />
        )}

      </Grid>
    </>
  );
};
