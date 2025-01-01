import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';

import { Box, Grid, IconButton } from '@flyksoft/design';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { DownloadSvg, FlashDiskSvg } from '@flyksoft/icons/svg';

import { Filter } from '../SalesReport/partials/Filter/Filter';

import { BusinessInteligenceTable } from './partials/BusinessInteligenceTable/BusinessInteligenceTable';
import { FilterDrawer } from './partials/FilterDrawer/FilterDrawer';
const BusinessInteligence = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const [showDrawer, setShowDrawer] = useState(false);
  const { t } = useTranslation();

  return (
    <>
      <Grid
        container
        sx={{
          borderRadius: (theme: any) => theme.spacing(4.5),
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
        <Grid item mt={4} lg={12}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            <Body2 fontWeight={600} fontSize={20}>
              {t('Business Intelligence: Appointments')}
            </Body2>
            <Box
              sx={{
                display: 'flex',
                gap: 2,
              }}
            >
              <IconButton>
                <FlashDiskSvg />
              </IconButton>
              <IconButton>
                <DownloadSvg />
              </IconButton>
            </Box>
          </Box>

          <Body2
            mt={2}
            fontSize={16}
            fontWeight={600}
            sx={{
              color: '#808080',
            }}
          >
            {t(
              'Provides insights into appointment metrics, such as booked percentage (productivity), pre-bookings, walk-ins and employee requests.'
            )}
          </Body2>
        </Grid>
        <Grid lg={12} item>
          <Filter showDrawer={() => setShowDrawer(true)} />
        </Grid>
        <Grid lg={12} item>
          <BusinessInteligenceTable />
        </Grid>
      </Grid>
      <FilterDrawer open={showDrawer} onClose={() => setShowDrawer(false)} />
    </>
  );
};

export default BusinessInteligence;