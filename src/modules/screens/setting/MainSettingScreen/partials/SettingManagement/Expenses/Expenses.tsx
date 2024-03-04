import { useState } from 'react';
import { Grid, Box } from '@flyksoft/design/components/importer';
import { useNavigate } from 'react-router-dom';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { SearchSvg } from '@flyksoft/icons/svg';
import { ROUTES } from '@flyksoft/routes/router';
import { ExpensesTable } from './partials/ExpensesTable/ExpensesTable';
import { UploadSvg } from '@flyksoft/icons/svg/common/UploadSvg';
import { FlashDiskSvg } from '@flyksoft/icons/svg/common/FlashDiskSvg';
import { AddBottomButton } from '@flyksoft/modules/Components/AddBottomButton/AddBottomButton';
import { useMediaQuery, useTheme } from '@mui/material';
import { Pagination } from '@flyksoft/design/components/importer';
import { BusinessSetupSideBar } from '../BusinessSetupSideBar/BusinessSetupSideBar';
import { ExpenseDrawer } from './partials/ExpenseDrawer/ExpenseDrawer';

export const Expenses = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const navigate = useNavigate();
  const theme = useTheme();
  const isMatch = useMediaQuery(theme.breakpoints.down('lg'));
  const [openDrawer, setOpenDrawer] = useState(false);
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
            <BusinessSetupSideBar />
          </Grid>
        )}
        <Grid
          sx={{ position: 'relative' }}
          item
          xl={9.5}
          lg={8.5}
          md={9}
          sm={12}
          xs={12}
          pb={45}
        >
          <Box
            sx={{
              display: 'flex',
              gap: 1,
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
            mb={4}
            ml={4}
            mt={6}
          >
            <Box>
              <InputText
                size='tiny'
                sx={{
                  width: '368px',
                  '& .MuiInputBase-root': {
                    borderRadius: (theme) => theme.spacing(1.9),
                    backgroundColor: (theme) => theme.palette.background.paper,
                    boxShadow: (theme) => theme.shadows[11],
                    '& input ': {
                      padding: '8px 16px',
                    },
                  },
                }}
                placeholder='Search by name or phone number'
                InputProps={{
                  endAdornment: <SearchSvg />,
                }}
              />
            </Box>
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
          </Box>
          <ExpensesTable openDrawer={() => setOpenDrawer(true)} />
          <Grid
            item
            sx={{
              position: 'absolute',
              bottom: '1.5rem',
              right: '1.5rem',
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
              width: '100%',
            }}
          >
            <Pagination
              sx={{
                '& .MuiPaginationItem-previousNext ': {
                  backgroundColor: '#FCFCFC !important',
                },
              }}
              size={!isMatch ? 'large' : 'medium'}
              count={4}
              defaultPage={0}
              shape='rounded'
            />
            <AddBottomButton
              onclick={() => navigate(ROUTES.SETTING_ADD_EXPENSES.main.href)}
            />
          </Grid>
        </Grid>
      </Grid>
      <ExpenseDrawer open={openDrawer} onClose={() => setOpenDrawer(false)} />
    </>
  );
};
