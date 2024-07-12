import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getAllGiftCardsRequest } from 'apis/settings/giftCards/getGiftCards';
import {
  useAllGiftCards,
  useGetGiftCardDetails,
} from 'apis/settings/giftCards/useGiftCards';
import { atom, useAtom } from 'jotai';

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

import { GiftCardDetailsDrawer } from '../GiftCardDetailsView/GiftCardDetailsDrawer';
import { GiftCardFilter } from '../GiftCardFilter/GiftCardFilter';

export const drawerManager = atom({
  show: false,
  GiftId: '',
});

export const TableOverview = (props: any) => {
  const { t } = useTranslation();
  const [GiftCardDrawerOpen, setGiftCardDrawerOpen] = useAtom(drawerManager);
  const [searchParams, setSearchParams] = useState<getAllGiftCardsRequest>({
    page: 1,
    itemCount: 8,
    query: undefined,
  });

  const { data, isLoading, refetch } = useAllGiftCards(searchParams);
  const {
    data: giftCardDetails,
    isLoading: giftCardDetailsLoading,
    refetch: dataDetailsRefech,
  } = useGetGiftCardDetails(GiftCardDrawerOpen.GiftId, {
    enabled: !!GiftCardDrawerOpen.GiftId,
  });

  useEffect(() => {
    if (props.refech) {
      setSearchParams({ ...searchParams, page: 1 });
      refetch();
    }
  }, [props.refech]);

  // this control list when action is delete giftcard
  useEffect(() => {
    if (GiftCardDrawerOpen.show === false) {
      refetch();
    }
  }, [GiftCardDrawerOpen.show]);

  if (isLoading) {
    return (
      <>
        <GiftCardFilter
          search={searchParams.query}
          onChange={(e) => {
            setSearchParams({ ...searchParams, query: e.target.value });
          }}
        />
        <Loading />
      </>
    );
  }
  return (
    <>
      <GiftCardFilter
        search={searchParams.query}
        onChange={(e) => {
          setSearchParams({ ...searchParams, query: e.target.value });
        }}
      />
      <TableContainer component={Paper}>
        <Table aria-label='simple table'>
          <TableHead
            sx={{
              width: '100%',
              '& th': {
                backgroundColor: (theme) => theme.palette.grey[100],
                fontSize: '14px',
                fontWeight: 600,
                color: (theme) => theme.palette.text.primary,
              },
            }}
          >
            <TableRow>
              <TableCell>{t('Number')}</TableCell>
              <TableCell>{t('Balance')}</TableCell>
              <TableCell>{t('Purchasing Customer')}</TableCell>
              <TableCell>{t('Owner Customer')}</TableCell>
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
                  <TableRow
                    key={item.id}
                    onClick={() => {
                      setGiftCardDrawerOpen({
                        ...GiftCardDrawerOpen,
                        show: true,
                        GiftId: item.id,
                      });
                      dataDetailsRefech();
                    }}
                  >
                    <TableCell>{item.code}</TableCell>
                    <TableCell>{item.balance}</TableCell>
                    <TableCell>
                      {item?.purchaseBy?.firstName} {item?.purchaseBy?.lastName}
                    </TableCell>
                    <TableCell>
                      {item?.customer.firstName} {item?.customer.lastName}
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
        {/* <AddBottomButton onclick={() => setGiftCardDrawerOpen(true)} /> */}
      </Box>
      {GiftCardDrawerOpen.show && (
        <GiftCardDetailsDrawer
          data={giftCardDetails}
          dataLoading={giftCardDetailsLoading}
          open={GiftCardDrawerOpen.show}
          onClose={() =>
            setGiftCardDrawerOpen({ ...GiftCardDrawerOpen, show: false })
          }
        ></GiftCardDetailsDrawer>
      )}
    </>
  );
};
