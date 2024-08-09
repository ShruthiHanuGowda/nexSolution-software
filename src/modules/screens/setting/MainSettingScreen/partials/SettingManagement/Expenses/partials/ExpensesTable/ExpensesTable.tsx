import { forwardRef } from 'react';
import { useTranslation } from 'react-i18next';
import { TExpensesInList } from 'types/expens';

import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';

import ExpenseItem from './partials/ExpenseItem';
import ExpenseSkeleton from './partials/ExpenseSkeleton';

const TABLE_HEADERS = [
  'Date',
  'Name',
  'Expenses type',
  'Payment method',
  'Amount',
  'Vat',
  'Total',
];

interface Props {
  expenses?: TExpensesInList[];
  isLoading?: boolean;
  openDrawer: (expense: TExpensesInList) => void;
}

export const ExpensesTable = forwardRef<HTMLDivElement, Props>(
  ({ expenses, isLoading, openDrawer }, ref) => {
    const { t } = useTranslation();
    return (
      <TableContainer ref={ref} component={Paper}>
        <Table aria-label='simple table'>
          <TableHead
            sx={{
              '& th': {
                backgroundColor: (theme) => theme.palette.grey[100],
                fontSize: '14px',
                fontWeight: 600,
                color: (theme) => theme.palette.text.primary,
              },
            }}
          >
            <TableRow>
              {TABLE_HEADERS.map((item) => (
                <TableCell key={item}>{t(item)}</TableCell>
              ))}
              <TableCell></TableCell>
            </TableRow>
          </TableHead>
          <TableBody
            sx={{
              backgroundColor: (theme) => theme.palette.grey[100],
              '& tr': {
                '& td': {
                  fontSize: '13px',
                },
              },
              '& th': {
                fontSize: '16px',
                fontWeight: '500',
                color: (theme) => theme.palette.common.black,
              },
              borderRadius: '0',
              '& tr:nth-of-type(odd)': {
                backgroundColor: (theme) => theme.palette.common.white,
              },
            }}
          >
            {isLoading &&
              new Array(8).fill(1).map((_, i) => <ExpenseSkeleton key={i} />)}
            {expenses?.map((item) => (
              <ExpenseItem
                key={item.id}
                expense={item}
                openDrawer={() => openDrawer(item)}
              />
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    );
  }
);
