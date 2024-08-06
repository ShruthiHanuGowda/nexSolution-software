import { useGetFilteredHistoryAppointment } from 'apis/Customer/customerApi';
import { formatDate } from 'helpers/date';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';

import {
  Pagination,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@flyksoft/design';
import { Skeleton } from '@mui/material';
import { useAtom } from 'jotai';
import { customerAppointmentHistoryFilter } from '../HistoryFilterDrawer';

export const AppointmentTab = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const [filter, setFilter] = useAtom(customerAppointmentHistoryFilter);
  const { data: customerAppointments, isLoading } = useGetFilteredHistoryAppointment(id!, filter);

  return (
    <>

      <TableContainer sx={{
        px: 2
      }}>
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
              <TableCell>{t('Checkout Date')}</TableCell>
              <TableCell>{t('Appointment Date')}</TableCell>
              <TableCell>{t('Status')}</TableCell>
              <TableCell>{t('Employee')}</TableCell>
              <TableCell>{t('Service')}</TableCell>
              <TableCell>{t('Invoice no')}</TableCell>
              <TableCell>{t('Price')}</TableCell>
              {/* <TableCell>Total Amount</TableCell> */}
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
            {isLoading && (
              <TableRow sx={{ cursor: 'pointer' }} key={0}>
                <TableCell><Skeleton variant='text' /></TableCell>
                <TableCell><Skeleton variant='text' /></TableCell>
                <TableCell><Skeleton variant='text' /></TableCell>
                <TableCell><Skeleton variant='text' /></TableCell>
                <TableCell><Skeleton variant='text' /></TableCell>
                <TableCell><Skeleton variant='text' /></TableCell>
                <TableCell><Skeleton variant='text' /></TableCell>
              </TableRow>
            )}
            {customerAppointments?.results?.map((row, i) => (
              <TableRow sx={{ cursor: 'pointer' }} key={i}>
                <TableCell>
                  {row.checkoutDate ? formatDate(row.checkoutDate) : 'N/A'}
                </TableCell>
                <TableCell>{row.date ? formatDate(row.date) : 'N/A'}</TableCell>
                <TableCell>{row.status}</TableCell>
                <TableCell>{row.employee}</TableCell>
                <TableCell>{row.service}</TableCell>
                <TableCell>
                  {row.invoiceNumber ? row.invoiceNumber : 'N/A'}
                </TableCell>
                <TableCell>
                  {row.currencyType} {row.price}
                </TableCell>
                {/* <TableCell>--</TableCell> */}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Pagination
        sx={{
          '& .MuiPaginationItem-previousNext ': {
            backgroundColor: '#FCFCFC !important',
          },
          mt: 1,
          mx: 2
        }}
        size={'medium'}
        count={customerAppointments?.lastPage}
        defaultPage={customerAppointments?.currentPage}
        shape='rounded'
        onChange={(event, value) => {
          setFilter({ ...filter, page: value });
        }
        }
      />
    </>
  );
};
