import { Grid } from '@flyksoft/design/components/importer';
import { useMediaQuery, useTheme } from '@mui/material';
import { useGetPaginatedExpenses } from 'apis/settings/expenseApis';
import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';
import { TExpensesInList } from 'types/expens';
import { BusinessSetupSideBar } from '../BusinessSetupSideBar/BusinessSetupSideBar';
import useIsSmallScreen from './../../../../useIsSmallScreen';

import { ExpensesContent } from './ExpensesContent';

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
  const isSmallScreen = useIsSmallScreen();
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
        <Grid item xl={2.5} lg={3} md={3}>
          <BusinessSetupSideBar isSmallScreen={isSmallScreen} />
        </Grid>
        {!isSmallScreen && (
          <ExpensesContent isSmallScreen={isSmallScreen} />
        )}
      </Grid>
    </>
  );
};
