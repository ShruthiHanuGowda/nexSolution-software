import { Box, Grid, IconButton } from '@flyksoft/design';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { DownloadSvg } from '@flyksoft/icons/svg';
import {
  serviceSalesReportDownloadApi,
  serviceSalesReportRequest,
} from 'apis/Report/ReportApi';
import { useserviceSalesReport } from 'apis/Report/useReport';
import { downloadPDF } from 'helpers/downloadCSV';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
// import { DataDisplay } from '../SalesReport/partials/DataDisplay/DataDisplay';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { useAtomValue } from 'jotai';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { Filter } from './partials/Filter/Filter';
import { ServiceSalesTable } from './partials/ServiceSalesTable/ServiceSalesTable';

const ServiceSales = () => {
  const branchId: any = useAtomValue(selectedBranchIdAtom);
  const { t } = useTranslation();
  const [filterValue, setFilerVAlue] = useState<serviceSalesReportRequest>({
    startDate: "",
  });
  const { data, isLoading, refetch } = useserviceSalesReport(filterValue);
  const DownloadServicesSales = async () => {
    const url = await serviceSalesReportDownloadApi(filterValue, branchId);
    url.file && downloadPDF(url.file, 'ServiceSales');
  };

  const shouldShowLoader = filterValue.startDate && isLoading;

  useEffect(() => {
    if (filterValue.startDate) {
      setFilerVAlue((prevFilterValue) => ({
        ...prevFilterValue,
        branchId,  // Update branchId in filter value
      }));
      refetch(); // Trigger refetch when branchId changes
    }
  }, [branchId, filterValue.startDate, refetch]); // Ensure that refetch is called when branchId changes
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
              {t('Service Sales')}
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
              <IconButton onClick={DownloadServicesSales}>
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
            {t('Shows the quantities and sales totals of services.')}
          </Body2>
        </Grid>
        <Grid lg={12} item>
          <Filter filterValue={setFilerVAlue} />
        </Grid>
        {/* <Grid lg={12} item>
          {!isLoading && data ? <DataDisplay datashow={data} /> : <Loading></Loading>}
        </Grid> */}

        {shouldShowLoader ? (
          <Grid lg={12} xs={12} sx={{ width: '100%' }} item>
            <Loading />
          </Grid>
        ) : (
          <>
            <Grid lg={12} xs={12} sx={{ width: '100%' }} item>
              {/* <Hidden lgDown> */}
              <Box sx={{ flex: 1 }}>
                {data && <ServiceSalesTable data={data} />}
              </Box>
              {/* </Hidden> */}
            </Grid>
          </>
        )}
      </Grid>
    </>
  );
};
export default ServiceSales;