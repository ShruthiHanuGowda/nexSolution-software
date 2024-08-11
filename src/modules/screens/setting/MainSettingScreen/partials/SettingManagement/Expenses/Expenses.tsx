import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';
import { Stack, useMediaQuery, useTheme } from '@mui/material';
import { useGetPaginatedExpenses } from 'apis/settings/expenseApis';
import { TExpensesInList } from 'types/expens';
import { Box, Grid, Pagination } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { SearchSvg } from '@flyksoft/icons/svg';
import { FlashDiskSvg } from '@flyksoft/icons/svg/common/FlashDiskSvg';
import { UploadSvg } from '@flyksoft/icons/svg/common/UploadSvg';
import { AddBottomButton } from '@flyksoft/modules/Components/AddBottomButton/AddBottomButton';
import { ROUTES } from '@flyksoft/routes/router';

import { BusinessSetupSideBar } from '../BusinessSetupSideBar/BusinessSetupSideBar';

import { ExpenseDrawer } from './partials/ExpenseDrawer/ExpenseDrawer';
import { ExpensesTable } from './partials/ExpensesTable/ExpensesTable';
import { DateRangePicker } from '@flyksoft/modules/Components/DateRangePicker/DaterangePicker';

export const Expenses = () => {
  const printAreaRef = useRef<HTMLDivElement>(null);
  const handlePrint = useReactToPrint({ content: () => printAreaRef.current });

  const matches = useMediaQuery('(min-width:900px)');
  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);


  const {
    data: expenses,
    page,
    setPage,
    isLoading,
  } = useGetPaginatedExpenses({
    startDate, 
    endDate
  });

  const navigate = useNavigate();
  const theme = useTheme();
  const { t } = useTranslation();
  const isMatch = useMediaQuery(theme.breakpoints.down('lg'));
  const [selectedExpense, setSelectedExpense] = useState<
    TExpensesInList | undefined
  >();



  return (
    <>
      <Grid
        container
        sx={{
          border: (theme) => `2px solid ${theme.palette.grey[300]}`,
          borderRadius: (theme) => theme.spacing(4.5),
          boxShadow: (theme) => theme.shadows[11],
          backgroundColor: (theme) => theme.palette.grey[100],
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
          sx={{ position: 'relative', overflow: 'scroll', height: 'calc(100vh - 135px)' }}
          item
          xl={9.5}
          lg={9}
          md={9}
          sm={12}
          xs={12}
        >
          <Box
            sx={{
              display: 'flex',
              gap: 1,
              alignItems: 'center',
              position: 'sticky',
              top: 0,

              height: 100,
              backgroundColor: (theme) => theme.palette.grey[100],
              justifyContent: 'space-between',
            }}
            mb={4}
            pl={4}
            mt={6}
          >
            <Box >


              <DateRangePicker
                dateFormat={'dd-mm-yyyy'}
                updateStartDate={setStartDate}
                updateEndDate={setEndDate}
              />
            
            </Box>
            <Box mr={2} sx={{ display: 'flex', flexDirection: 'row' }}>
              <Box
                p={1}
                sx={{
                  borderRadius: (theme) => theme.spacing(1.9),
                  backgroundColor: (theme) => theme.palette.background.paper,
                  boxShadow: (theme) => theme.shadows[11],
                  border: (theme) => `2px solid ${theme.palette.grey[300]}`,
                }}
                mr={2}
                onClick={handlePrint}
              >
                <FlashDiskSvg />
              </Box>
              <Box
                p={1}
                sx={{
                  borderRadius: (theme) => theme.spacing(1.9),
                  backgroundColor: (theme) => theme.palette.background.paper,
                  boxShadow: (theme) => theme.shadows[11],
                  border: (theme) => `2px solid ${theme.palette.grey[300]}`,
                }}
                onClick={() =>
                  window.navigator.share({
                    title: 'Extenses',
                    url: window.location.href,
                  })
                }
              >
                <UploadSvg />
              </Box>
            </Box>
          </Box>
          <ExpensesTable
            ref={printAreaRef}
            isLoading={isLoading}
            expenses={expenses?.results}
            openDrawer={(expense) => setSelectedExpense(expense)}
          />
          <Stack
            direction='row'
            mt='auto'
            alignItems='center'
            width='100%'
            justifyContent='space-between'
            px={4}
            py={2}
          >
            <Pagination
              sx={{
             
                '& .MuiPaginationItem-previousNext ': {
                  backgroundColor: '#FCFCFC !important',
                },
              }}
              page={page}
              onChange={(_, value) => setPage(value)}
              size={!isMatch ? 'large' : 'medium'}
              count={expenses?.lastPage}
              shape='rounded'
            />
            
            <AddBottomButton
            
              onclick={() => navigate(ROUTES.SETTING_ADD_EXPENSES.main.href)}
            />
          </Stack>
        </Grid>
      </Grid>
      <ExpenseDrawer
        expenseID={selectedExpense?.id}
        onClose={() => setSelectedExpense(undefined)}
      />
    </>
  );
};
