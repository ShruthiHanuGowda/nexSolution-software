import { Box, Grid, IconButton } from '@flyksoft/design';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { DownloadSvg, FlashDiskSvg } from '@flyksoft/icons/svg';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { appointmentReportDownloadApi, purchaseReportRequest } from 'apis/Report/ReportApi';
import { useAppointmentReport } from 'apis/Report/useReport';
import dayjs from 'dayjs';
import { downloadPDF } from 'helpers/downloadCSV';
import { useAtomValue } from 'jotai';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { Filter } from '../ServiceSales/partials/Filter/Filter';
import { AppointmentCancellationTable } from './partials/AppointmentCancellationTable/AppointmentCancellationTable';

const AppointmentCancellation = () => {
  const { t } = useTranslation();
  const branchId: any = useAtomValue(selectedBranchIdAtom);
  const [filterValue, setFilerVAlue] = useState<purchaseReportRequest>({
    startDate: dayjs(new Date()).format('YYYY-MM-DD'),
  });
  const { data, isLoading } = useAppointmentReport(filterValue);
  const DownloadSaledReport = async () => {
    const url = await appointmentReportDownloadApi(filterValue, branchId);
    url.file && downloadPDF(url.file, 'appointmentCancellationReport');
  };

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
              {t('Appointment Cancellations')}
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
              <IconButton onClick={DownloadSaledReport}>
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
              'Shows customer and appointment details for canceled appointments.'
            )}
          </Body2>
        </Grid>
        <Grid lg={12} item>
          <Filter filterValue={setFilerVAlue} />
        </Grid>
        {/* <Grid lg={12} item> */}
        {/* <AppointmentCancellationTable /> */}
        {/* {!isLoading && data ? (
            <AppointmentCancellationTable data={data} />
          ) : (
            <Loading></Loading>
          )} */}

        {isLoading ? (
          <Grid lg={12} xs={12} sx={{ width: '100%' }} item>
            <Loading></Loading>
          </Grid>
        ) : (
          <>
            <Grid lg={12} xs={12} sx={{ width: '100%' }} item>
              {/* <Hidden lgDown> */}
              <Box sx={{ flex: 1 }}>
                {data && <AppointmentCancellationTable data={data} />}
              </Box>
              {/* </Hidden> */}
            </Grid>
          </>
        )}
      </Grid>
      {/* </Grid> */}
    </>
  );
};

export default AppointmentCancellation;