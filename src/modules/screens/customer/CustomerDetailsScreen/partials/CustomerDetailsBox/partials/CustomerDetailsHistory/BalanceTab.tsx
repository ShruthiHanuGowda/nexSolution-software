import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@flyksoft/design';
import { Box } from '@flyksoft/design/components';
import PrintOutlinedIcon from '@mui/icons-material/PrintOutlined';
import { Pagination, Skeleton } from '@mui/material';
import { useGetBalanceHistory } from 'apis/Customer/customerApi';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';
import { AddBalancePrintCopy } from './AddBalancePrintCopy';

// Define BalanceData interface
interface BalanceData {
  addedBy: string;
  amount: number;
  currencyType: string;
  date: string;
  method: string;
  type: string;
}

export const BalanceTab = () => {
  const { id } = useParams();
  const [page, setPage] = useState<number>(1);
  const { data: balanceHistory, isLoading } = useGetBalanceHistory(id!, page);
  const { t } = useTranslation();
  const printRef = useRef<HTMLDivElement>(null);
  const [balanceData, setBalanceData] = useState<BalanceData | null>(null);

  // Printing function
  const handlePrint = useReactToPrint({
    content: () => printRef.current,
    onAfterPrint: () => {
      console.log('Print complete');
      setBalanceData(null); // Clear balanceData after printing
    },
  });

  const handlePrints = (row: BalanceData) => {
    setBalanceData(row); // Set the selected row's data for printing
    handlePrint(); // Trigger the print dialog
  };

  return (
    <>
      <div style={{ display: 'none' }}>
        {/* Render the print component using the selected row data */}
        {balanceData && (
          <AddBalancePrintCopy balanceData={balanceData} amount={0} method="cash" type="payable" ref={printRef} />
        )}
      </div>
      <TableContainer sx={{ px: 2 }}>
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
              <TableCell>{t('Actions')}</TableCell>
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
                <TableCell><Skeleton variant='text' width={'100%'} /></TableCell>
                <TableCell><Skeleton variant='text' width={'100%'} /></TableCell>
                <TableCell><Skeleton variant='text' width={'100%'} /></TableCell>
                <TableCell><Skeleton variant='text' width={'100%'} /></TableCell>
                <TableCell><Skeleton variant='text' width={'100%'} /></TableCell>
                <TableCell><Skeleton variant='text' width={'100%'} /></TableCell>
                <TableCell><Skeleton variant='text' width={'100%'} /></TableCell>
              </TableRow>
            )}
            {balanceHistory?.results?.map((row) => (
              <TableRow sx={{ cursor: 'pointer' }} key={row.id}>
                <TableCell>{row.addedBy}</TableCell>
                <TableCell>{row.amount}</TableCell>
                <TableCell>{row.currencyType}</TableCell>
                <TableCell>{row.date}</TableCell>
                <TableCell>{row.method}</TableCell>
                <TableCell>{row.type}</TableCell>
                <TableCell>
                  <Box mt={2}>
                    <PrintOutlinedIcon
                      onClick={() => handlePrints(row)} // Pass the row data for printing
                      style={{ cursor: 'pointer' }}
                      color='action'
                    />
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Box display="flex" justifyContent="center">
        <Pagination
          count={balanceHistory?.meta?.totalPages}
          page={page}
          onChange={(e, p) => setPage(p)}
        />
      </Box>
    </>
  );
};
