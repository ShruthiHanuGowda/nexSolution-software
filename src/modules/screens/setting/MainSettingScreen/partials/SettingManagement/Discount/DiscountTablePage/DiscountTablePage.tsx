import { useState } from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
import { DiscountSidebar } from '../DiscountSidebar';
import { useTheme } from '@mui/system';
import {
  Button,
  Box,
  Grid,
  Body2,
  Tab,
  Tabs,
} from '@flyksoft/design/components';
import { UploadSvg, FlashDiskSvg } from '@flyksoft/icons/svg';
import { SharedTable } from '../SharedTable/SharedTable';
import { EditSvg, DeleteSvg } from '@flyksoft/icons/svg';
import { ROUTES } from '@flyksoft/routes/router';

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
    icon: <EditSvg />,
    onClick: () => console.log('peaceful like wind'),
  },
  {
    lable: 'Delete',
    icon: <DeleteSvg />,
    onClick: () => console.log('deletion'),
  },
];

export const DiscountTablePage = () => {
  const matches = useMediaQuery('(min-width:900px)');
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
          <Grid container direction={"row"} mt={2} ml={2} sx={{ justifyContent: "space-between" }}>
            <Grid item>
              <Body2 fontSize={20} fontWeight={600}>
                Discount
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
            rows={rows}
            DropMenueItems={DropMenueItems}
            addRoute={ROUTES.SETTING_DISCOUNT_ADD.main.href}
          />
        </Grid>
      </Grid>
    </>
  );
};
