import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';

import { Box, Grid, IconButton } from '@flyksoft/design';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { DownloadSvg, FlashDiskSvg } from '@flyksoft/icons/svg';

import { Filter } from '../ServiceSales/partials/Filter/Filter';

import { CashflowTable } from './partials/CashflowTable/CashflowTable';

export const Cashflow = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();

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
              Cashflow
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
            Shows gross and net totals for cashflow. Includes all
            cash-equivalent forms of payment and ignores non-cash payments like
            gift cards, packages, etc.
          </Body2>
        </Grid>
        <Grid lg={12} item>
          <Filter />
        </Grid>
        <Grid lg={12} item>
          <CashflowTable />
        </Grid>
      </Grid>
    </>
  );
};
