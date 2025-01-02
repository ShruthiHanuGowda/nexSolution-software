import { Skeleton } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import {
  useDeleteDailyDeals,
  useDuplicateDailyDeals,
  useGetDailyDeals,
} from 'apis/settings/Discount/dailydeals';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';

import { Body2, Box, Grid } from '@flyksoft/design/components';
import { FlashDiskSvg, UploadSvg } from '@flyksoft/icons/svg';
import { ROUTES } from '@flyksoft/routes/router';

import { DiscountSidebar } from '../DiscountSidebar';
import { SharedTable } from '../SharedTable/SharedTable';

const DailyDealsTablePage = () => {
  const { t } = useTranslation();
  const matches = useMediaQuery('(min-width:900px)');
  const navigate = useNavigate();
  const [page, setPage] = useState<number>(1);
  const { data: discountList, isLoading } = useGetDailyDeals(page);
  const {
    deleteDailyDealsHandler,
    isLoading: deleteLoading,
    isSuccess: deleteSuccess,
  } = useDeleteDailyDeals();

  const {
    duplicateDailyDealsHandler,
    isLoading: duplicateLoading,
    isSuccess: duplicateSuccess,
  } = useDuplicateDailyDeals();

  const DropMenueItems = [
    {
      lable: 'View',
      onClick: (id: string) => {
        navigate(ROUTES.SETTING_DAILY_DEAL_EDIT_BASE.main.href + id);
      },
    },
    {
      lable: t('Edit'),
      onClick: (id: string) => {
        navigate(ROUTES.SETTING_DAILY_DEAL_EDIT_BASE.main.href + id);
      },
    },
    {
      lable: t('Duplicate'),
      onClick: (id: string) => duplicateDailyDealsHandler(id),
    },
    {
      lable: t('Delete'),
      onClick: (id: string) => deleteDailyDealsHandler(id),
    },
  ];

  const handlePageChange = (page: number) => {
    setPage(page);
  };
  return (
    <>
      <Grid
        container
        sx={{
          border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
          borderRadius: (theme: any) => theme.spacing(4.5),
          boxShadow: (theme: any) => theme.shadows[11],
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
        {matches && (
          <Grid item xl={2.5} lg={3} md={3}>
            <DiscountSidebar />
          </Grid>
        )}
        <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12}>
          <Grid
            container
            direction={'row'}
            mt={2}
            ml={2}
            sx={{ justifyContent: 'space-between' }}
          >
            <Grid item>
              <Body2 fontSize={20} fontWeight={600}>
                {t('Daily Deals')}
              </Body2>
            </Grid>
            <Grid item>
              <Box mr={2} sx={{ display: 'flex', flexDirection: 'row' }}>
                <Box
                  p={1}
                  sx={{
                    borderRadius: (theme) => theme.spacing(1.9),
                    backgroundColor: (theme) => theme.palette.background.paper,
                    boxShadow: (theme) => theme.shadows[11],
                    border: (theme: any) =>
                      `2px solid ${theme.palette.grey[300]}`,
                  }}
                  mr={2}
                >
                  <FlashDiskSvg />
                </Box>
                <Box
                  p={1}
                  sx={{
                    borderRadius: (theme) => theme.spacing(1.9),
                    backgroundColor: (theme) => theme.palette.background.paper,
                    boxShadow: (theme) => theme.shadows[11],
                    border: (theme: any) =>
                      `2px solid ${theme.palette.grey[300]}`,
                  }}
                >
                  <UploadSvg />
                </Box>
              </Box>
            </Grid>
          </Grid>
          {isLoading || deleteLoading || duplicateLoading ? (
            <Skeleton />
          ) : (
            <SharedTable
              rows={discountList?.results}
              DropMenueItems={DropMenueItems}
              addRoute={ROUTES.SETTING_DAILY_DEALS_ADD.main.href}
              lastPage={discountList?.lastPage}
              page={page}
              handlePageChange={handlePageChange}
            />
          )}
        </Grid>
      </Grid>
    </>
  );
};
export default DailyDealsTablePage;