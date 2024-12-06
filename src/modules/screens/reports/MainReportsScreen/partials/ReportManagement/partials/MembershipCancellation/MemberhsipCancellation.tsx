import { Box, Grid, IconButton } from '@flyksoft/design';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { DownloadSvg, FlashDiskSvg } from '@flyksoft/icons/svg';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { membershipCancelDownloadApi, purchaseReportRequest } from 'apis/Report/ReportApi';
import { membershipCancelReport } from 'apis/Report/useReport';
import dayjs from 'dayjs';
import { downloadPDF } from 'helpers/downloadCSV';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Filter } from '../ServiceSales/partials/Filter/Filter';
import { MembershipCancellationTable } from './partials/MembershipCancellationTable';

export const MembershipCancellation = () => {
  const { t } = useTranslation();
  const [filterValue, setFilerVAlue] = useState<purchaseReportRequest>({
    startDate: dayjs(new Date()).format('YYYY-MM-DD'),
  });
  const { data, isLoading } = membershipCancelReport(filterValue);
  const DownloadSaledReport = async () => {
    const url = await membershipCancelDownloadApi(filterValue);
    url.file && downloadPDF(url.file, 'membershipCancelReport');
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
              {t('Membership Cancellations')}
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
              <IconButton sx={{ width: '40px', height: '40px' }}
                onClick={DownloadSaledReport}>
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
            {t('Shows memberships canceled within the selected time period.')}
          </Body2>
        </Grid>
        <Grid lg={12} item>
          <Filter filterValue={setFilerVAlue} />
        </Grid>
        <Grid lg={12} item>
          {/* <MembershipCancellationTable /> */}
          {!isLoading && data ? (
            <MembershipCancellationTable data={data} />
          ) : (
            <Loading></Loading>
          )}
        </Grid>
      </Grid>
    </>
  );
};
