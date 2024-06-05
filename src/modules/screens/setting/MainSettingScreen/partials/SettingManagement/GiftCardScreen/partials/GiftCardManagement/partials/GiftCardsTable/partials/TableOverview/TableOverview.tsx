import {
  Box,
  Pagination,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { useAllGiftCards } from 'apis/settings/giftCards/useGiftCards';
import { useEffect, useState } from 'react';
import { GiftCardFilter } from '../GiftCardFilter/GiftCardFilter';

export const TableOverview = (props) => {
  const [searchParams, setSearchParams] = useState({ page: 1, itemCount: 8 });
  const { data, isLoading, refetch } = useAllGiftCards(
    searchParams.page,
    searchParams.itemCount
  );
  useEffect(() => {
    if (props.refech) {
      setSearchParams({ ...searchParams, page: 1 });
      refetch();
    }
  }, [props.refech]);
  if (isLoading) {
    return <Loading />;
  }
  return (
    <>
      <GiftCardFilter />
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
              <TableCell>Number</TableCell>
              <TableCell>Balance</TableCell>
              <TableCell>Purchasing Customer</TableCell>
              <TableCell>Owner Customer</TableCell>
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
            {data &&
              data.results.map((item: any) => {
                return (
                  <TableRow key={item.id}>
                    <TableCell>{item.code}</TableCell>
                    <TableCell>{item.balance}</TableCell>
                    <TableCell></TableCell>
                    <TableCell>
                      {item.customer.firstName} {item.customer.lastName}
                    </TableCell>
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </TableContainer>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          pt: 4,
          '& button': {
            fontWeight: 600,
          },
        }}
        mx={4}
        mb={4}
      >
        <Pagination
          sx={{
            '& .MuiPaginationItem-previousNext ': {
              backgroundColor: '#FCFCFC !important',
            },
          }}
          //  size={!isMatch ? 'large' : 'medium'}
          onChange={(e, value) =>
            setSearchParams({ ...searchParams, page: value })
          }
          count={data?.lastPage}
          defaultPage={searchParams.page}
          shape='rounded'
        />
        {/* <AddBottomButton onclick={() => setNewTimeDrawerOpen(true)} /> */}
      </Box>
    </>
  );
};
