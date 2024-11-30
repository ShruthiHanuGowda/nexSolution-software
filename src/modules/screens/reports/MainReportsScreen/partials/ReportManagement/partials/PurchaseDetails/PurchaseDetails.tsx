import useMediaQuery from '@mui/material/useMediaQuery';
import {
  purchaseReportRequest
} from 'apis/Report/ReportApi';
import { usePurchaseInventoryReport } from 'apis/Report/useReport';
import dayjs from 'dayjs';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Box, Grid, IconButton } from '@flyksoft/design';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { DownloadSvg } from '@flyksoft/icons/svg';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';

import { Filter } from '../ServiceSales/partials/Filter/Filter';

import { ProductInvetoryTable } from './partials/ProductInventoryTable/ProductInventoryTable';

export const PurchaseDetails = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const { t } = useTranslation();
  const [filterValue, setFilerVAlue] = useState<purchaseReportRequest>({
    startDate: dayjs(new Date()).format('YYYY-MM-DD'),
  });
  // const [filterValue, setFilerVAlue] = useState<productInventoryReportRequest>({
  //   date: dayjs(new Date()).format('YYYY-MM-DD'),
  // });
  const { data, isLoading } = usePurchaseInventoryReport(filterValue);

  // const DownloadProductInventory = async () => {
  //   const url = await productInventoryReportDownloadApi(filterValue);
  //   url.file && downloadPDF(url.file, 'ProductInventoryReport');
  // };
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
              alignItems: 'center',
            }}
          >
            <Body2 fontWeight={600} fontSize={20} sx={{ mt: '8px' }}>
              {t('Purchase Details Date Range')}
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
              {/* <IconButton onClick={DownloadProductInventory}>
                <DownloadSvg />
              </IconButton> */}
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
            {t('Shows the stock of products at the end of the selected day.')}
          </Body2>
        </Grid>
        <Grid lg={12} item>
          <Filter filterValue={setFilerVAlue} singleDate={false} />
        </Grid>
        <Grid lg={12} item>
          {!isLoading && data ? (
            <ProductInvetoryTable data={data} />
          ) : (
            <Loading></Loading>
          )}
        </Grid>
      </Grid>
    </>
  );
};
