import { Box, Grid, IconButton } from '@flyksoft/design';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { DownloadSvg, FlashDiskSvg } from '@flyksoft/icons/svg';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import {
  giftcardReportDownloadApi,
  // serviceSalesReportDownloadApi,
  giftCardSalesReportRequest,
} from 'apis/Report/ReportApi';
import { useserviceGiftCard } from 'apis/Report/useReport';
import dayjs from 'dayjs';
import { downloadPDF } from 'helpers/downloadCSV';
import { useAtomValue } from 'jotai';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { Filter } from '../ServiceSales/partials/Filter/Filter';
import { GiftCardSalesTable } from './partials/GiftCardSalesTable/GiftCardSalesTable';

export const GiftCardSales = () => {
  const branchId: any = useAtomValue(selectedBranchIdAtom);
  const { t } = useTranslation();
  const [filterValue, setFilerVAlue] = useState<giftCardSalesReportRequest>({
    startDate: dayjs(new Date()).format('YYYY-MM-DD'),
  });
  const { data, isLoading } = useserviceGiftCard(filterValue);
  const DownloadGiftCardReport = async () => {
    const url = await giftcardReportDownloadApi(filterValue, branchId);
    url.file && downloadPDF(url.file, 'GiftCardReport');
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
              {t('Gift Card Sales')}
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
              <IconButton
                sx={{ width: '40px', height: '40px' }}
                onClick={DownloadGiftCardReport}
              >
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
            {t('Shows the quantities and sales totals of gift cards.')}
          </Body2>
        </Grid>
        <Grid lg={12} item>
          <Filter filterValue={setFilerVAlue} />
        </Grid>
        {/* <Grid lg={12} item>
          <GiftCardSalesTable />
        </Grid> */}

        {/* <Grid lg={12} item>
          {!isLoading && data ? <DataDisplay datashow={data} /> : <Loading></Loading>}
        </Grid> */}
        <Grid lg={12} item>
          {!isLoading && data ? (
            <GiftCardSalesTable data={data} />
          ) : (
            <Loading></Loading>
          )}
        </Grid>
      </Grid>
    </>
  );
};
