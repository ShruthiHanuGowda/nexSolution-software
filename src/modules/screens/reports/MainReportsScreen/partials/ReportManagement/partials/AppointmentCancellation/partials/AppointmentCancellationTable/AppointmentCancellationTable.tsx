import { useTranslation } from 'react-i18next';

import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';

const ROWS = [
  {
    Date: '4/5/2024',
    Customer: 'Marchella Miller',
    Phone_Number: '09716584201',
    employee: 'Saniya-V',
    Type: 'Normal',
    Canceled_On: '4/5/2024',
    Next_appointment: '4/5/2024',
  },
];

export const AppointmentCancellationTable = () => {
  const { t } = useTranslation();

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
            <TableCell>{t('Date')}</TableCell>
            <TableCell>{t('Customer')}</TableCell>
            <TableCell>{t('Phone Number')}</TableCell>
            <TableCell>{t('employee(s)')}</TableCell>
            <TableCell>{t('Type')}</TableCell>
            <TableCell>{t('Canceled On')}</TableCell>
            <TableCell>{t('Next appointment')}</TableCell>
          </TableRow>
        </TableHead>
        <TableBody
          sx={{
            backgroundColor: (theme) => theme.palette.common.white,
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
          {ROWS.map((row) => (
            <TableRow sx={{ cursor: 'pointer' }} key={row.Date}>
              <TableCell scope='row'>{row.Date}</TableCell>
              <TableCell scope='row'>{row.Customer}</TableCell>
              <TableCell scope='row'>{row.Phone_Number}</TableCell>
              <TableCell scope='row'>{row.employee}</TableCell>
              <TableCell>{row.Type}</TableCell>
              <TableCell>{row.Canceled_On}</TableCell>
              <TableCell scope='row'>{row.Next_appointment}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
