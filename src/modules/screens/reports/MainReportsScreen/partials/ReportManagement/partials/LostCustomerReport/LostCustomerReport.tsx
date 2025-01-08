import { Box, Grid, IconButton } from '@flyksoft/design';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { DownloadSvg } from '@flyksoft/icons/svg';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { lostCustomerReportApiRequest } from 'apis/Report/ReportApi';
import { useLostCustomerReport } from 'apis/Report/useReport';
import { useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { Filter } from './partials/Filter/Filter';
import { SalesReportTable } from './partials/SalesReportTable/SalesReportTable';

const LostCustomerReport = () => {
  const branchId: any = useAtomValue(selectedBranchIdAtom);
  const [filterValue, setFilerVAlue] = useState<lostCustomerReportApiRequest>({
    lastDays: 0,
  });

  const { data, isLoading, refetch } = useLostCustomerReport(filterValue);
  const { t } = useTranslation();

  // Refetch data when either filterValue.lastDays or branchId changes
  useEffect(() => {
    if (filterValue.lastDays > 0) {
      refetch(); // Trigger refetch when lastDays filter is applied
    }
  }, [filterValue.lastDays, branchId, refetch]);

  // Show loader conditionally if filter is set and loading
  const shouldShowLoader = filterValue.lastDays > 0 && isLoading;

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
            }}
          >
            <Body2 fontWeight={600} fontSize={20}>
              {t('Lost Customer Report')}
            </Body2>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <IconButton sx={{ width: '40px', height: '40px' }}>
                <DownloadSvg />
              </IconButton>
            </Box>
          </Box>
          <Body2 mt={2} fontSize={16} fontWeight={600} sx={{ color: '#808080', mt: '8px' }}>
            {t('Shows the quantities and sales totals of memberships.')}
          </Body2>
        </Grid>

        <Grid lg={12} xs={12} item>
          <Filter
            setFilerVAlue={setFilerVAlue}
            filterValue={filterValue}
          />
        </Grid>

        {shouldShowLoader ? (
          <Grid lg={12} xs={12} sx={{ width: '100%' }} item>
            <Loading />
          </Grid>
        ) : (
          <Grid lg={12} xs={12} sx={{ width: '100%' }} item>
            <Box sx={{ flex: 1 }}>
              {data && <SalesReportTable data={data} />}
            </Box>
          </Grid>
        )}
      </Grid>
    </>
  );
};

export default LostCustomerReport;
