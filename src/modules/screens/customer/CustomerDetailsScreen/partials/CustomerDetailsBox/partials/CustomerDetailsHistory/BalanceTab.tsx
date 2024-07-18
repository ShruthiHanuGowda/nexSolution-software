import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { useGetBalanceHistory } from 'apis/Customer/customerApi';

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

export const BalanceTab = () => {
  const { id } = useParams();
  const { data: balanceHistory, isLoading } = useGetBalanceHistory(id);
  const { t } = useTranslation();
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
            <TableCell>{t('Added By')}</TableCell>
            <TableCell>{t('Amount')}</TableCell>
            <TableCell>{t('Currency Type')}</TableCell>
            <TableCell>{t('Date')}</TableCell>
            <TableCell>{t('Method')}</TableCell>
            <TableCell>{t('Type')}</TableCell>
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
          {balanceHistory?.results?.map((row) => (
            <TableRow sx={{ cursor: 'pointer' }} key={row.id}>
              <TableCell>{row.addedBy}</TableCell>
              <TableCell>{row.amount}</TableCell>
              <TableCell>{row.currencyType}</TableCell>
              <TableCell>{row.date}</TableCell>
              <TableCell>{row.method}</TableCell>
              <TableCell>{row.type}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
