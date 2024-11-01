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
  const [balanceData, setBalanceData]: any = useState<BalanceData | null>(null);

  const handlePrint = (row: BalanceData) => {
    setBalanceData(row)
    if (printRef.current) {
      // Open the print window
      const width = 1000; // Desired width of the print window
      const height = 600; // Desired height of the print window

      // Calculate the center position
      const left = (window.screen.width / 2) - (width / 2);
      const top = (window.screen.height / 2) - (height / 2);

      const printWindow = window.open('', '', `height=${height},width=${width},top=${top},left=${left}`);

      if (printWindow) {
        // Write the inner HTML of the printRef directly to the print window
        printWindow.document.write(`
                  <html>
                    <head>
                      <title>Print Invoice</title>
                      <style>
                        body {
                          font-family: Arial, sans-serif;
                          margin: 20px;
                          background-color: #f8f8f8;
                        }
                        table {
                          width: 100%;
                          border-collapse: collapse;
                          margin-bottom: 20px;
                          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
                          background-color: white;
                        }
                        th, td {
                          padding: 8px;
                          text-align: left;
                          border: none;
                        }
                        th {
                          background-color: #f2f2f2;
                          font-weight: bold;
                        }
                      </style>
                    </head>
                    <body>
                      ${printRef.current.innerHTML}
                    </body>
                  </html>
              `);
        printWindow.document.close(); // Close the document to render it
        printWindow.print(); // Trigger print dialog
        printWindow.close(); // Optionally close the window after printing
      } else {
        console.error('Print window could not be opened. Please check popup settings.');
      }
    }
  };

  return (
    <>
      <div ref={printRef} style={{ display: 'none' }}>
        {/* Use the selected row data when rendering the print component */}
        <AddBalancePrintCopy balanceData={balanceData} amount={0} method="cash" type="payable" ref={printRef} />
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
                      onClick={() => handlePrint(row)} // Call print with the row data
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
