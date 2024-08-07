import { useGetFilteredHistoryProduct } from 'apis/Customer/customerApi';
import { formatEnglishDate } from 'helpers/date';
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
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { useAtom } from 'jotai';
import { customerProductHistoryFilter } from '../HistoryFilterDrawer';

export const ProductTab = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const [filter, setFilter] = useAtom(customerProductHistoryFilter);
  const { data: customerProducts, isLoading } = useGetFilteredHistoryProduct(id!, filter);

  if (isLoading) {
    return <Loading />;
  }

  return (
    <>
      <TableContainer
        sx={{
          px: 2
        }}
      >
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
              <TableCell>{t('Purchase Date')}</TableCell>
              {/* <TableCell>Branch Name</TableCell> */}
              <TableCell>{t('Barcode')}</TableCell>
              <TableCell>{t('Product')}</TableCell>
              <TableCell>{t('Invoice no')}</TableCell>
              <TableCell>{t('Qty')}</TableCell>
              <TableCell>{t('Price')}</TableCell>
              <TableCell>{t('Total Amount')}</TableCell>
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
            {customerProducts?.results?.map((row) => (
              <TableRow sx={{ cursor: 'pointer' }} key={row.id}>
                <TableCell scope='row'>{formatEnglishDate(row.purchaseDate)}</TableCell>
                {/* <TableCell>-</TableCell> */}
                <TableCell>{row.barcode}</TableCell>
                <TableCell>{row.name}</TableCell>
                <TableCell>{row.invoiceNumber}</TableCell>
                <TableCell>{row.quantity}</TableCell>
                <TableCell>
                  {row.currencyType} {row.price}
                </TableCell>
                <TableCell>
                  {row.currencyType} {row.total}
                </TableCell>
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
          mx: 2,
        }}
        size={'medium'}
        count={customerProducts?.lastPage}
        defaultPage={customerProducts?.currentPage}
        shape='rounded'
        onChange={(event, value) => {
          setFilter({ ...filter, page: value });
        }
        }
      />
    </>
  );
};
