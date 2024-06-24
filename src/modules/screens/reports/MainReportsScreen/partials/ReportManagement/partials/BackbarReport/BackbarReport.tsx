import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';

import { Box, Grid, IconButton } from '@flyksoft/design';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { DownloadSvg, FlashDiskSvg } from '@flyksoft/icons/svg';

import { Filter } from '../ServiceSales/partials/Filter/Filter';

import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { backbarReportDownloadApi, backbarReportRequest } from 'apis/Report/ReportApi';
import { useBackbarReport } from 'apis/Report/useReport';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { BackbarReportTable } from './partials/BackbarReportTable/BackbarReportTable';
import { downloadCSV, downloadPDF } from 'helpers/downloadCSV';

export const BackbarReport = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const [filterValue, setFilerVAlue] = useState<backbarReportRequest>({ startDate: dayjs(new Date()).format('YYYY-MM-DD') });
  const { data, isLoading } = useBackbarReport(filterValue);

  const DownloadBackbarReport = async () => {
    const url = await backbarReportDownloadApi(filterValue)
    url.file && downloadPDF(url.file, "BackbarReport")
  }
  // useEffect(() => {
  //   console.log({ filterValue })
  // }, [filterValue])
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
              alignItems: 'center'
            }}
          >
            <Body2 fontWeight={600} fontSize={20} sx={{ mt: '8px' }}>
              Backbar Report
            </Body2>
            <Box
              sx={{
                display: 'flex',
                gap: 2,
              }}
            >
              {/* <IconButton>
                <FlashDiskSvg />
              </IconButton> */}
              <IconButton onClick={DownloadBackbarReport}>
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
            Shows
          </Body2>
        </Grid>
        <Grid lg={12} item>
          <Filter filterValue={setFilerVAlue} />
        </Grid>
        <Grid lg={12} item>
          {data && !isLoading ? <BackbarReportTable data={data} /> : <Loading></Loading>}
        </Grid>
      </Grid>
    </>
  );
};
