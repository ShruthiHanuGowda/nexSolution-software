import { Box, Grid, IconButton } from '@flyksoft/design';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { DownloadSvg, FlashDiskSvg } from '@flyksoft/icons/svg';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { backbarReportRequest, GiftcardUsageDownloadApi } from 'apis/Report/ReportApi';
import { useGiftcardUsageReport } from 'apis/Report/useReport';
import { downloadPDF } from 'helpers/downloadCSV';
import { useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { Filter } from '../ServiceSales/partials/Filter/Filter';
import { GiftCardUsageTable } from './partials/GiftCardUsageTable/GiftCardUsageTable';

const GiftCardUsage = () => {
  const branchId: any = useAtomValue(selectedBranchIdAtom);
  const [filterValue, setFilerVAlue] = useState<backbarReportRequest>({
    startDate: "",
  });
  const { data, isLoading, refetch } = useGiftcardUsageReport(filterValue);
  const DownloadGiftcardUsageReport = async () => {
    const url = await GiftcardUsageDownloadApi(filterValue, branchId);
    url.file && downloadPDF(url.file, 'giftCardUsageReport');
  };
  const { t } = useTranslation();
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
  }, [branchId, filterValue.startDate, refetch]);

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
              {t('Gift Card Usage')}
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
              <IconButton onClick={DownloadGiftcardUsageReport}>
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
            {t('Shows the details of gift cards usages.')}
          </Body2>
        </Grid>
        <Grid lg={12} item>
          <Filter filterValue={setFilerVAlue} />
        </Grid>
        {/* <Grid lg={12} item>
          <GiftCardUsageTable />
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
                {data && <GiftCardUsageTable data={data} />}
              </Box>
              {/* </Hidden> */}
            </Grid>
          </>
        )}
      </Grid >
    </>
  );
};
export default GiftCardUsage;