import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import useMediaQuery from '@mui/material/useMediaQuery';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';

import { BusinessSetupSideBar } from '../BusinessSetupSideBar/BusinessSetupSideBar';

import { Details } from './partials/Details/Details';
import { EditBusinessDetails } from './partials/EditBusinessDetails/EditBusinessDetails';

export const BusinessDetails = () => {
  const [editMode, setEditMode] = useState(false);
  const matches = useMediaQuery('(min-width:900px)');
  const { t } = useTranslation();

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
        {matches && (
          <Grid item xl={2.5} lg={3} md={3} sx={{   overflow: 'scroll',   height:'calc(100vh - 135px)'}}>
            <BusinessSetupSideBar />
          </Grid>
        )}
        <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2} sx={{   overflow: 'scroll',   height:'calc(100vh - 135px)'}}>
          <Grid item mt={4}>
            <Body2 fontWeight={600} fontSize={20}>
              {t('Business Details')}
            </Body2>
          </Grid>
          <Grid item mt={2}>
            <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
              {t('Edit business name, website, country, and currency.')}
            </Body2>
          </Grid>
          {!editMode ? (
            <Details setEditMode={setEditMode} />
          ) : (
            <EditBusinessDetails setEditMode={setEditMode} />
          )}
        </Grid>
      </Grid>
    </>
  );
};
