import PrintOutlinedIcon from '@mui/icons-material/PrintOutlined';
import { useGetBalanceHistory } from 'apis/Customer/customerApi';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@flyksoft/design';
import { Pagination, Skeleton } from '@mui/material';
import { Box } from '@mui/system';
import { useState } from 'react';

export const BalanceTab = () => {
  const { id } = useParams();
  const [page, setPage] = useState<number>(1);
  const { data: balanceHistory, isLoading } = useGetBalanceHistory(id!, page);
  const { t } = useTranslation();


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
                  <PrintOutlinedIcon style={{ fontSize: 25 }} />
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
