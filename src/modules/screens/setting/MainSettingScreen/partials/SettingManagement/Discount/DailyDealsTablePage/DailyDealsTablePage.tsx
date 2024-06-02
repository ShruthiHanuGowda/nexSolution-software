import { useState } from 'react';
import { useNavigate } from 'react-router';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useGetDiscounts } from 'apis/settings/Discount/discount';

import { Body2, Box, Grid } from '@flyksoft/design/components';
import { FlashDiskSvg, UploadSvg } from '@flyksoft/icons/svg';
import { ROUTES } from '@flyksoft/routes/router';

import { DiscountSidebar } from '../DiscountSidebar';
import { SharedTable } from '../SharedTable/SharedTable';
const rows = [
  {
    Date: '2/13/2024',
    Name: 'Test',
    CreatedBy: 'Admin',
    DateRange: '2/13/2024 to 3/13/2024',
    Status: 'AED 50.00',
    Revenue: '0',
  },
];
const DropMenueItems = [
  {
    lable: 'Edit',
    onClick: () => console.log('peaceful like wind'),
  },
  {
    lable: 'Duplicate',
    onClick: () => console.log('deletion'),
  },
  {
    lable: 'Delete',
    onClick: () => console.log('deletion'),
  },
];

export const DailyDealsTablePage = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const navigate = useNavigate();
  const [page, setPage] = useState<number>(1);
  const { data: discountList, isLoading } = useGetDiscounts(page);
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
                Daily Deals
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
          <SharedTable
            rows={discountList?.results}
            DropMenueItems={DropMenueItems}
            addRoute={ROUTES.SETTING_DAILY_DEALS_ADD.main.href}
            lastPage={discountList?.lastPage}
            page={page}
            handlePageChange={handlePageChange}
          />
        </Grid>
      </Grid>
    </>
  );
};
