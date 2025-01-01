import { Box, Grid, IconButton } from '@flyksoft/design';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { DownloadSvg } from '@flyksoft/icons/svg';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import {
  salesReportApiRequest,
  salesReportDownloadApi,
} from 'apis/Report/ReportApi';
import { usesalesReport } from 'apis/Report/useReport';
import { downloadPDF } from 'helpers/downloadCSV';
import { useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { Filter } from './partials/Filter/Filter';
import { FilterDrawer } from './partials/FilterDrawer/FilterDrawer';
import { SalesReportTable } from './partials/SalesReportTable/SalesReportTable';
import { SummeryTableReports } from './partials/summeryTable/summeryTable';

const SalesReport = () => {
  const branchId: any = useAtomValue(selectedBranchIdAtom);
  const [showDrawer, setShowDrawer] = useState(false);
  const [filterValue, setFilerVAlue] = useState<salesReportApiRequest>({
    startDate: "",
    employees: [],
    includeInactiveEmployees: false,
    refetchOnWindowFocus: false,
    staleTime: 0
  });
  console.log("sale initial filterValue", filterValue)
  const { data, isLoading, refetch } = usesalesReport(filterValue);
  const { t } = useTranslation();
  const DownloadSaledReport = async () => {
    const url = await salesReportDownloadApi(filterValue, branchId);
    url.file && downloadPDF(url.file, 'SalesReport');
  };

  // Conditionally show loader only if startDate is valid and loading
  const shouldShowLoader = filterValue.startDate && isLoading;
  console.log("shouldShowLoader sales", shouldShowLoader)
  useEffect(() => {
    if (filterValue.startDate) {
      setFilerVAlue((prevFilterValue) => ({
        ...prevFilterValue,
        branchId, // Update branchId in filter value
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
              {t('Sales Report')}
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
              <IconButton
                sx={{ width: '40px', height: '40px' }}
                onClick={DownloadSaledReport}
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
              mt: '8px',
            }}
          >
            {t('Shows the service and product totals by day, week or month.')}
          </Body2>
        </Grid>
        <Grid lg={12} xs={12} item>
          <Filter
            showDrawer={() => setShowDrawer(true)}
            setFilerVAlue={setFilerVAlue}
            filterValue={filterValue}
          />
        </Grid>

        {shouldShowLoader ? (
          <Grid lg={12} xs={12} sx={{ width: '100%' }} item>
            <Loading />
          </Grid>
        ) : (
          <>
            <Grid lg={12} xs={12} sx={{ width: '100%' }} item>
              {/* <Hidden lgDown> */}
              <Box sx={{ flex: 1 }}>
                {data && <SalesReportTable data={data} />}
              </Box>
              {/* </Hidden> */}
            </Grid>

            <Grid lg={12} xs={12} sx={{ width: '100%' }} item>
              {/* <Hidden lgDown> */}
              <Box sx={{ flex: 1 }}>
                {data && (
                  <SummeryTableReports data={data} filterValue={filterValue} />
                )}
              </Box>
              {/* </Hidden> */}
            </Grid>
          </>
        )}

        {/* <Grid lg={12} xs={12} item>
          {!isLoading ? (data && <AllServiceCards data={data} />) : <Loading></Loading>}

        </Grid> */}
      </Grid>
      <FilterDrawer
        open={showDrawer}
        onClose={() => setShowDrawer(false)}
        setFilerVAlue={setFilerVAlue}
        filterValue={filterValue}
      />
    </>
  );
};
export default SalesReport;
