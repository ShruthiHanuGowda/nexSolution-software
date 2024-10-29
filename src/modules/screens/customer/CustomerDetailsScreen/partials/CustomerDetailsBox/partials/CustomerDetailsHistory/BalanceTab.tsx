import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@flyksoft/design';
import {
  Box
} from '@flyksoft/design/components';
import PrintOutlinedIcon from '@mui/icons-material/PrintOutlined';
import { Pagination, Skeleton } from '@mui/material';
import { useGetBalanceHistory } from 'apis/Customer/customerApi';
import { useGetReceiptOptions } from 'apis/settings/receipt/receiptApi';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';

export const BalanceTab = () => {
  const { id } = useParams();
  const [page, setPage] = useState<number>(1);
  const { data: balanceHistory, isLoading } = useGetBalanceHistory(id!, page);
  const { t } = useTranslation();
  const [selectedRow, setSelectedRow] = useState<any>(null);
  const { data: receiptOptions } = useGetReceiptOptions();

  const handleRowClick = (row) => {
    setSelectedRow(row); // Set the selected row data in state
    setTimeout(handlePrint, 0); // Use a timeout to ensure state is updated before printing
  };

  const handlePrint = () => {
    console.log("selectedRow", selectedRow)
    const width = 1000; // Desired width of the print window
    const height = 800; // Desired height of the print window

    // Calculate the center position
    const left = (window.screen.width / 2) - (width / 2);
    const top = (window.screen.height / 2) - (height / 2);

    // Open the print window with calculated dimensions and position
    const printWindow = window.open('', '', `height=${height},width=${width},top="${top}",left=${left}`);

    if (printWindow) {
      // Create the HTML content for printing
      printWindow.document.write(`
          <html>
            <head>
              <style>
                body {
                  font-family: Arial, sans-serif;
                  margin: 20px;
                  background-color: #f8f8f8; /* Light background color for contrast */
                }
                table {
                  width: 100%;
                  border-collapse: collapse;
                  margin-bottom: 20px;
                  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1); /* Shadow effect for paper look */
                  background-color: white; /* White background for table */
                }
                th, td {
                  padding: 8px;
                  text-align: left;
                  border: none; /* Remove border */
                }
                th {
                  background-color: #f2f2f2;
                  font-weight: bold; /* Make header bold */
                }
                h2 {
                  text-align: center; /* Center the heading */
                }
              </style>
            </head>
            <body>
              <table>
                <thead>
                  <tr>
                    <th>${t('Invoice To:')}</th>
                    <th>${t('Amount')}</th>
                    <th>${t('Currency Type')}</th>
                    <th>${t('Date')}</th>
                    <th>${t('Method')}</th>
                    <th>${t('Type')}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>${selectedRow.addedBy}</td>
                    <td style="padding: 8px; text-align: left; border: none;">${selectedRow.amount}</td>
                    <td>${selectedRow.currencyType}</td>
                    <td>${selectedRow.date}</td>
                    <td>${selectedRow.method}</td>
                    <td>${selectedRow.type}</td>
                  </tr>
                </tbody>
              </table>
            </body>
          </html>
        `);
      printWindow.document.close(); // Close the document to render it
      printWindow.print(); // Trigger print dialog
      printWindow.close(); // Optionally close the window after printing
    }
  }
  return (
    <>
      <TableContainer sx={{
        px: 2,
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
                <TableCell><Box mt={2}> {/* mt={2} applies a margin-top of 16px (based on Material-UI's spacing unit) */}
                  <PrintOutlinedIcon
                    onClick={() => handleRowClick(row)}
                    style={{ fontSize: 25 }} />
                </Box></TableCell>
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
        count={balanceHistory?.lastPage}
        defaultPage={balanceHistory?.currentPage}
        shape='rounded'
        onChange={(event, value) => {
          setPage(value);
        }
        }
      />
    </>
  );
};
