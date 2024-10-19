import { Box, Grid, IconButton } from '@flyksoft/design';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { DownloadSvg, FlashDiskSvg } from '@flyksoft/icons/svg';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';
import {
  employeeSalesReportApiRequest,
} from 'apis/Report/ReportApi';
import { useEmployeeSalesReport } from 'apis/Report/useReport';
import dayjs from 'dayjs';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { EmployeeSalesReportTable } from './partials/EmployeeSalesReportTable/EmployeeSalesReportTable';
import { Filter } from './partials/Filter/Filter';

export const EmployeeSalesReport = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const [showDrawer, setShowDrawer] = useState(false);
  const [filterValue, setFilerVAlue] = useState<employeeSalesReportApiRequest>({
    startDate: dayjs(new Date()).format('YYYY-MM-DD'),
    employees: [],
    includeInactiveEmployees: false,
  });
  const { data, isLoading, refetch } = useEmployeeSalesReport(filterValue);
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
              Employee Sales Report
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
            Shows the quantities and sales totals for services and products sold
            by each employee.
          </Body2>
        </Grid>
        <Grid lg={12} item>
          <Filter
            showDrawer={() => setShowDrawer(true)}
            setFilerVAlue={setFilerVAlue}
            filterValue={filterValue}
          />
        </Grid>
        {/* <Grid lg={12} item> */}
        {/* <DataDisplay datashow={undefined} /> */}
        {/* </Grid> */}
        <Grid lg={12} item>
          <EmployeeSalesReportTable data={data} />
        </Grid>
      </Grid>
    </>
  );
};
