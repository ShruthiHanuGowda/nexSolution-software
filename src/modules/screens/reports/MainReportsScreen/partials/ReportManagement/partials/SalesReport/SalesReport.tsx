import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';
import { useState } from 'react';

import { Box, Grid, Hidden, IconButton } from '@flyksoft/design';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { DownloadSvg } from '@flyksoft/icons/svg';

import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { salesReportApiRequest, salesReportDownloadApi } from 'apis/Report/ReportApi';
import { usesalesReport } from 'apis/Report/useReport';
import dayjs from 'dayjs';
import { downloadPDF } from 'helpers/downloadCSV';
import { AllServiceCards } from './partials/AllServiceCards/AllServiceCards';
import { DataDisplay } from './partials/DataDisplay/DataDisplay';
import { Filter } from './partials/Filter/Filter';
import { FilterDrawer } from './partials/FilterDrawer/FilterDrawer';
import { SalesReportTable } from './partials/SalesReportTable/SalesReportTable';
import { SummeryTableReports } from './partials/summeryTable/summeryTable';



export const SalesReport = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const [showDrawer, setShowDrawer] = useState(false);
  const [filterValue, setFilerVAlue] = useState<salesReportApiRequest>({ startDate: dayjs(new Date()).format('YYYY-MM-DD'), employees: [], includeInactiveEmployees: false });
  const { data, isLoading, refetch } = usesalesReport(filterValue)

  const DownloadSaledReport = async () => {
    const url = await salesReportDownloadApi(filterValue)
    url.file && downloadPDF(url.file, "SalesReport")
  }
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
              {/* <IconButton sx={{ width: '40px', height: '40px' }}>
                <FlashDiskSvg />
              </IconButton> */}
              <IconButton sx={{ width: '40px', height: '40px' }} onClick={DownloadSaledReport}>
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
          <Filter showDrawer={() => setShowDrawer(true)} setFilerVAlue={setFilerVAlue} filterValue={filterValue} />

        </Grid>
        {/* <Grid lg={12} xs={12} item>
          {!isLoading ? (data && <DataDisplay datashow={data} />) : <Loading></Loading>}


        </Grid> */}
        <Grid lg={12} xs={12} sx={{ width: '100%' }} item>
          {/* <Hidden lgDown> */}
          <Box sx={{ flex: 1 }}>
            {!isLoading ? (data && <SalesReportTable data={data} />) : <Loading></Loading>}
          </Box>
          {/* </Hidden> */}

        </Grid>

        <Grid lg={12} xs={12} sx={{ width: '100%' }} item>
          {/* <Hidden lgDown> */}
          <Box sx={{ flex: 1 }}>
            {!isLoading ? (data && < SummeryTableReports data={data} filterValue={filterValue} />) : <Loading></Loading>}
          </Box>
          {/* </Hidden> */}

        </Grid>

        {/* <Grid lg={12} xs={12} item>
          {!isLoading ? (data && <AllServiceCards data={data} />) : <Loading></Loading>}

        </Grid> */}
      </Grid>
      <FilterDrawer open={showDrawer} onClose={() => setShowDrawer(false)} setFilerVAlue={setFilerVAlue} filterValue={filterValue} />
    </>
  );
};
