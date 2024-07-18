import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { useGetFilteredHistoryAppointment } from 'apis/Customer/customerApi';
import { formatDate } from 'helpers/date';

import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';

export const AppointmentTab = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const { data: customerAppointments, isLoading } =
    useGetFilteredHistoryAppointment(id);

  if (isLoading) {
    return <Loading />;
  }

  return (
    <TableContainer component={Paper}>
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
            <TableCell>{t('ID')}</TableCell>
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
          {customerAppointments?.results?.map((row, i) => (
            <TableRow sx={{ cursor: 'pointer' }} key={row.invoiceNumber}>
              <TableCell scope='row'>{i + 1}</TableCell>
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
  );
};
