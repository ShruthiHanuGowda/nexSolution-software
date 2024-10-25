import { useTheme } from '@emotion/react';
import { Button, useMediaQuery } from '@mui/material';
import { useCreateInvoice, useGetInvoices } from 'apis/Invoice/invoiceApi';
import { formatDate } from 'helpers/date';
import { useAtom, useSetAtom } from 'jotai';
import { useState } from 'react';

import {
  Box,
  IconButton,
  InputText,
  Pagination,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import {
  AddSvg,
  DownloadSvg,
  FilterSvg,
  FlashDiskSvg,
  SearchSvg,
} from '@flyksoft/icons/svg';
import { finalCheckoutAtom } from '@flyksoft/modules/screens/appointment/MainAppointmentScreen/partials/FinalCheckoutDrawer';
import { singleCheckoutDrawerAtom } from '@flyksoft/modules/screens/appointment/MainAppointmentScreen/partials/SingleCheckoutDrawer';

import {
  filterInvoicesAmountAtom,
  filterInvoicesDrawerAtom,
  filterInvoicesEmployeesAtom,
  filterInvoicesEndDateAtom,
  filterInvoicesPaymentMethodAtom,
  filterInvoicesStartDateAtom,
  filterInvoicesStatusAtom,
} from './FilterInvoicesDrawer';

const Page = () => {
  const [openFilter, setOpenFilter] = useAtom(filterInvoicesDrawerAtom);
  const [finalCheckout, setFinalCheckout] = useAtom(finalCheckoutAtom);
  const [sale, setSale] = useState();
  const [pageCount, setPageCount] = useState(1);
  const setSingleCheckoutDrawer = useSetAtom(singleCheckoutDrawerAtom);
  const createInvoice = useCreateInvoice();
  const theme = useTheme();
  const isMatch = useMediaQuery(theme.breakpoints.down('lg'));
  const [status, setStatus] = useAtom(filterInvoicesStatusAtom);
  const [startDate, setStartDate] = useAtom(filterInvoicesStartDateAtom);
  const [endDate, setEndDate] = useAtom(filterInvoicesEndDateAtom);
  const [amount, setAmount] = useAtom(filterInvoicesAmountAtom);
  const [paymentMethod, setPaymentMethod] = useAtom(
    filterInvoicesPaymentMethodAtom
  );
  const [selectedEmployeeItems, setSelectedEmployeeItems] = useAtom(
    filterInvoicesEmployeesAtom
  );
  const hasFilter =
    status ||
    paymentMethod ||
    startDate ||
    endDate ||
    // sale ||
    amount.fromAmount ||
    amount.toAmount ||
    selectedEmployeeItems.length > 0;

  const { data: invoices } = useGetInvoices({
    sale: sale,
    fromAmount: amount.fromAmount.length > 0 ? amount.fromAmount : 0,
    toAmount: amount.toAmount.length > 0 ? amount.toAmount : 0,
    status: status,
    paymentMethod: paymentMethod,
    saleDate: {
      start: startDate ? formatDate(startDate) : null,
      end: endDate ? formatDate(endDate) : null,
    },
    includeEmployees: selectedEmployeeItems?.map((item) => item.id),
    page: pageCount,
    itemCount: 10,
  });

  return (
    <Box
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        boxShadow: (theme) => theme.shadows[11],
        backgroundColor: (theme) => theme.palette.grey[100],
        border: (theme) => `1.5px solid ${theme.palette.grey[300]}`,
        py: { lg: 5, xs: 2 },
        my: 3,
        minHeight: { lg: '460px', xs: '315px' },
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          px: { lg: 4, xs: 2 },
          pb: { lg: 2.5, xs: 1.5 },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            gap: 1,
            alignItems: 'end',
          }}
        >
          <InputText
            value={sale}
            onChange={(e) => setSale(e.target.value)}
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
            placeholder='Search by sale number'
            InputProps={{
              endAdornment: <SearchSvg />,
            }}
          />
          <IconButton
            onClick={() => setOpenFilter(true)}
            sx={{
              backgroundColor: (theme) => theme.palette.primary.main,
              boxShadow: (theme) => theme.shadows[13],
              '&:hover': {
                backgroundColor: (theme) => theme.palette.primary.main,
              },
              p: 1,
              borderRadius: '15px',
            }}
          >
            <FilterSvg />
          </IconButton>
          {hasFilter && (
            <Button
              mr={1}
              sx={{ px: 1 }}
              variant='outlined'
              onClick={() => {
                setStatus(null);
                setStartDate();
                setEndDate();
                setAmount({ fromAmount: '', toAmount: '' });
                setPaymentMethod('');
                setSelectedEmployeeItems([]);
                // setSale(null);
              }}
            >
              Clear Filters
            </Button>
          )}
        </Box>
        <Box
          sx={{
            display: 'flex',
            gap: 2,
          }}
        >
          <IconButton>
            <FlashDiskSvg />
          </IconButton>
          <IconButton>
            <DownloadSvg />
          </IconButton>
        </Box>
      </Box>
      <TableContainer component={Paper}>
        <Table aria-label='simple table'>
          <TableHead
            sx={{
              '& th': {
                backgroundColor: (theme) => theme.palette.grey[100],
                fontSize: '16px',
                fontWeight: 600,
                color: (theme) => theme.palette.text.primary,
              },
            }}
          >
            <TableRow>
              <TableCell>Sale</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Due Date</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Total</TableCell>
            </TableRow>
          </TableHead>
          <TableBody
            sx={{
              backgroundColor: (theme) => theme.palette.grey[100],
              '& tr': {
                '& td': {
                  fontSize: '14px',
                  fontWeight: '400',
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
            {invoices?.results?.map((row) => (
              <TableRow
                sx={{ cursor: 'pointer' }}
                key={row.invoiceNumber}
                onClick={() => setFinalCheckout(row?.id)}
              >
                <TableCell>
                  {row.invoiceNumber ? row.invoiceNumber : 'N/A'}
                </TableCell>
                <TableCell>{row.date ? row.date : 'N/A'}</TableCell>
                <TableCell>{row.dueDate ? row.dueDate : 'N/A'}</TableCell>
                <TableCell>{row.customer ? row.customer : 'N/A'}</TableCell>
                <TableCell>{row.status ? row.status : 'N/A'}</TableCell>
                <TableCell>{row.total}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          px: { lg: 4, xs: 2 },
          pt: 4,
          '& button': {
            fontWeight: 600,
          },
          pb: { lg: 0, xs: 3 },
        }}
      >
        {Math.ceil(invoices?.maxItemsCount / 10) > 1 && (
          <Pagination
            sx={{
              '& .MuiPaginationItem-previousNext ': {
                backgroundColor: '#FCFCFC !important',
              },
              mt: 2,
            }}
            size={!isMatch ? 'large' : 'medium'}
            count={Math.ceil(invoices?.maxItemsCount / 10)}
            defaultPage={1}
            shape='rounded'
            page={pageCount}
            onChange={(event, value) => setPageCount(value)}
          />
        )}

        <IconButton
          onClick={() => {
            createInvoice.mutate(
              {},
              {
                onSuccess: (data) => {
                  setSingleCheckoutDrawer(data.id);
                },
              }
            );
          }}
          sx={{
            position: 'absolute',
            bottom: '18px',
            right: '70px',
            backgroundColor: (theme) => theme.palette.primary.main,
            boxShadow: (theme) => theme.shadows[13],
            '&:hover': {
              backgroundColor: (theme) => theme.palette.primary.main,
            },
            px: { lg: 1.5, xs: 1 },
            py: { lg: 1.3, xs: 1 },
            borderRadius: '15px',
          }}
        >
          <AddSvg />
        </IconButton>
      </Box>
    </Box>
  );
};

export default Page;
