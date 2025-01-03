import { Box, Grid, IconButton } from '@flyksoft/design';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { DownloadSvg } from '@flyksoft/icons/svg';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import {
  productInventoryReportDownloadApi,
  productInventoryReportRequest,
} from 'apis/Report/ReportApi';
import { useProductInventoryReport } from 'apis/Report/useReport';
import { downloadPDF } from 'helpers/downloadCSV';
import { useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { Filter } from '../ServiceSales/partials/Filter/Filter';
import { ProductInvetoryTable } from './partials/ProductInventoryTable/ProductInventoryTable';

const ProductInventory = () => {
  const branchId: any = useAtomValue(selectedBranchIdAtom);
  const { t } = useTranslation();
  const [filterValue, setFilerVAlue] = useState<productInventoryReportRequest>({
    date: "",
  });
  const { data, isLoading, refetch } = useProductInventoryReport(filterValue);

  const DownloadProductInventory = async () => {
    const url = await productInventoryReportDownloadApi(filterValue, branchId);
    url.file && downloadPDF(url.file, 'ProductInventoryReport');
  };

  const shouldShowLoader = filterValue.date && isLoading;

  useEffect(() => {
    if (filterValue.date) {
      setFilerVAlue((prevFilterValue) => ({
        ...prevFilterValue,
        branchId, // Update branchId in filter value
      }));
      refetch(); // Trigger refetch when branchId changes
    }
  }, [branchId, filterValue.date, refetch]);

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
              {t('Product Inventory')}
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
              <IconButton onClick={DownloadProductInventory}>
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
          <Filter filterValue={setFilerVAlue} singleDate={true} />
        </Grid>
        {/* <Grid lg={12} item>
          {!isLoading && data ? (
            <ProductInvetoryTable data={data} />
          ) : (
            <Loading></Loading>
          )}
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
                {data && <ProductInvetoryTable data={data} />}
              </Box>
              {/* </Hidden> */}
            </Grid>
          </>
        )}
      </Grid>
    </>
  );
};

export default ProductInventory;