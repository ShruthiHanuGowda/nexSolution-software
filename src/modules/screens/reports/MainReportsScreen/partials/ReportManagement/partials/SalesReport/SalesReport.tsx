import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';
import { useEffect, useState } from 'react';

import { Box, Grid, Hidden, IconButton } from '@flyksoft/design';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { DownloadSvg, FlashDiskSvg } from '@flyksoft/icons/svg';

import { AllServiceCards } from './partials/AllServiceCards/AllServiceCards';
import { DataDisplay } from './partials/DataDisplay/DataDisplay';
import { Filter } from './partials/Filter/Filter';
import { FilterDrawer } from './partials/FilterDrawer/FilterDrawer';
import { SalesReportTable } from './partials/SalesReportTable/SalesReportTable';
import { SalesReportTableMobile } from './partials/SalesReportTableMobile/SalesReportTableMobile';



export const SalesReport = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const [showDrawer, setShowDrawer] = useState(false);
  const [filterValue, setFilerVAlue] = useState<{
    startDate: string,
    endDate: string,
    employees: string[],
    includeInactiveEmployees: boolean
  }>();

  useEffect(() => {
    console.log({ filterValue })
  }, [filterValue])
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
        <Grid item mt={4} xs={12} lg={12}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              justifyItems: 'flex-end',
            }}
          >
            <Body2 fontWeight={600} fontSize={20}>
              Sales Report
            </Body2>
            <Box
              sx={{
                display: 'flex',
                gap: 2,

              }}
            >
              <IconButton sx={{ width: '40px', height: '40px' }}>
                <FlashDiskSvg />
              </IconButton>
              <IconButton sx={{ width: '40px', height: '40px' }}>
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
              mt: '8px'
            }}
          >
            Shows the service and product totals by day, week or month.
          </Body2>
        </Grid>
        <Grid lg={12} xs={12} item>
          <Filter showDrawer={() => setShowDrawer(true)} filterValue={setFilerVAlue} />

        </Grid>
        <Grid lg={12} xs={12} item>
          <DataDisplay />


        </Grid>
        <Grid lg={12} xs={12} sx={{ width: '100%' }} item>
          <Hidden lgDown>
            <Box sx={{ flex: 1 }}>
              <SalesReportTable />
            </Box>
          </Hidden>
          <Hidden lgUp>
            <SalesReportTableMobile />
          </Hidden>
        </Grid>
        <Grid lg={12} xs={12} item>
          <AllServiceCards />
        </Grid>
      </Grid>
      <FilterDrawer open={showDrawer} onClose={() => setShowDrawer(false)} />
    </>
  );
};
