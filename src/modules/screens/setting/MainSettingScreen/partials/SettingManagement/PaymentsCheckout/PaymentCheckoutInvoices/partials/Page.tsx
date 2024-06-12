import { useCreateInvoice, useGetInvoices } from 'apis/Invoice/invoiceApi';
import { useAtom, useSetAtom } from 'jotai';

import {
  Box,
  IconButton,
  InputText,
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

import { filterInvoicesDrawerAtom } from './FilterInvoicesDrawer';

const invoicesData = [
  {
    saleNumber: 1001,
    date: '2024-06-01',
    customerName: 'John Doe',
    status: 'Complete',
    total: 100,
  },
  {
    saleNumber: 1002,
    date: '2024-06-02',
    customerName: 'Jane Smith',
    status: 'Pending',
    total: 200,
  },
  {
    saleNumber: 1003,
    date: '2024-06-03',
    customerName: 'Bob Johnson',
    status: 'Cancelled',
    total: 0,
  },
  {
    saleNumber: 1004,
    date: '2024-06-04',
    customerName: 'Alice Williams',
    status: 'Complete',
    total: 150,
  },
  {
    saleNumber: 1005,
    date: '2024-06-05',
    customerName: 'Charlie Brown',
    status: 'Complete',
    total: 300,
  },
];
const Page = () => {
  const [openFilter, setOpenFilter] = useAtom(filterInvoicesDrawerAtom);
  const [finalCheckout, setFinalCheckout] = useAtom(finalCheckoutAtom);
  const setSingleCheckoutDrawer = useSetAtom(singleCheckoutDrawerAtom);
  const createInvoice = useCreateInvoice();

  const { data: invoices } = useGetInvoices({
    sale: 'string',
    fromAmount: 0,
    toAmount: 0,
    status: 'open',
    paymentMethod: 'string',
    saleDate: {
      start: 'string',
      end: 'string',
    },
    includeEmployees: ['string'],
    page: 0,
    itemCount: 0,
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
            //   value={customerFilter?.query}
            //   onChange={(e) =>
            //     setCustomerFilter({
            //       ...customerFilter,
            //       query: e.target.value,
            //     })
            //   }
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
            {invoicesData?.map((row) => (
              <TableRow
                sx={{ cursor: 'pointer' }}
                key={row.saleNumber}
                onClick={() => setFinalCheckout(true)}
              >
                <TableCell>{row.saleNumber}</TableCell>
                <TableCell>{row.date}</TableCell>
                <TableCell>{row.customerName}</TableCell>
                <TableCell>{row.status}</TableCell>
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
        {/* <Pagination
          sx={{
            '& .MuiPaginationItem-previousNext ': {
              backgroundColor: '#FCFCFC !important',
            },
          }}
          size={!isMatch ? 'large' : 'medium'}
          count={Math.ceil(totalCustomers / 5)}
          defaultPage={customerFilter.page}
          shape='rounded'
          onChange={(event, value) =>
            setCustomerFilter({ ...customerFilter, page: value })
          }
        /> */}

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
