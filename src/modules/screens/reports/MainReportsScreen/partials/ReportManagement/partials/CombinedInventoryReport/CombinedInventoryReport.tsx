import { Box, Grid, IconButton } from '@flyksoft/design';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { DownloadSvg, FlashDiskSvg } from '@flyksoft/icons/svg';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import {
  EmployeeReportDownloadApi,
  employeeSalesReportApiRequest,
} from 'apis/Report/ReportApi';
import { useEmployeeSalesReport } from 'apis/Report/useReport';
import { downloadPDF } from 'helpers/downloadCSV';
import { useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { CurrentStock } from './partials/CurrentStock/CurrentStock';
import { EmployeeSalesReportTable } from './partials/EmployeeSalesReportTable/EmployeeSalesReportTable';
import { Filter } from './partials/Filter/Filter';
import { SalesByBrand } from './partials/SalesByBrand/SalesByBrand';
import { SalesByType } from './partials/SalesByType/SalesByType';

const CombinedInventoryReport = () => {
  const branchId: any = useAtomValue(selectedBranchIdAtom);
  const [showDrawer, setShowDrawer] = useState(false);
  const [filterValue, setFilerVAlue] = useState<employeeSalesReportApiRequest>({
    startDate: "",
    employees: [],
    includeInactiveEmployees: false,
    refetchOnWindowFocus: false,
    staleTime: 0
  });
  console.log("employee initial filterValue", filterValue)
  const { data, isLoading, refetch } = useEmployeeSalesReport(filterValue);
  const { t } = useTranslation();
  const DownloadSaledReport = async () => {
    const url = await EmployeeReportDownloadApi(filterValue, branchId);
    url.file && downloadPDF(url.file, 'CombinedInventoryReport');
  };

  // Conditionally show loader only if startDate is valid and loading
  const shouldShowLoader = filterValue.startDate && isLoading;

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
        <Grid item mt={4} lg={12}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            <Body2 fontWeight={600} fontSize={20}>
              {t('Combined Inventory Report')}
            </Body2>
            <Box
              sx={{
                display: 'flex',
                // gap: 2,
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
            // mt={2}
            fontSize={16}
            fontWeight={600}
            sx={{
              color: '#808080',
            }}
          >
            Shows the Sales By Type Report.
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
        {/* <Grid lg={12} item>
          <EmployeeSalesReportTable data={data} />
        </Grid> */}
        {shouldShowLoader ? (
          <Grid lg={12} xs={12} sx={{ width: '100%' }} item>
            <Loading />
          </Grid>
        ) : (
          <>
            <Grid container spacing={3}>
              <Grid lg={12} xs={12} sx={{ width: '100%' }} item>
                {/* <Hidden lgDown> */}
                <Box sx={{ flex: 1 }}>
                  {data && <EmployeeSalesReportTable data={data} />}
                </Box>
                {/* </Hidden> */}
              </Grid>

              <Grid lg={12} xs={12} sx={{ width: '100%' }} item>
                {/* <Hidden lgDown> */}
                <Box sx={{ flex: 1 }}>
                  {data && <SalesByBrand data={data} />}
                </Box>
                {/* </Hidden> */}
              </Grid>
              <Grid lg={12} xs={12} sx={{ width: '100%' }} item>
                {/* <Hidden lgDown> */}
                <Box sx={{ flex: 1 }}>
                  {data && <SalesByType data={data} />}
                </Box>
                {/* </Hidden> */}
              </Grid>
              <Grid lg={12} xs={12} sx={{ width: '100%' }} item>
                {/* <Hidden lgDown> */}
                <Box sx={{ flex: 1 }}>
                  {data && <CurrentStock data={data} />}
                </Box>
                {/* </Hidden> */}
              </Grid>
            </Grid>
          </>
        )}
      </Grid>
    </>
  );
};

export default CombinedInventoryReport;
