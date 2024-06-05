import { Dispatch, SetStateAction, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { useMediaQuery, useTheme } from '@mui/material';
import { Box, Pagination } from '@flyksoft/design';
import { TableOverview } from './partials/TableOverview/TableOverview';
import { AddBottomButton } from '@flyksoft/modules/Components';
import { NewGiftCardDrawer } from './partials/NewGiftCardDrawer/NewGiftCardDrawer';
import { GiftCardFilter } from './partials/GiftCardFilter/GiftCardFilter';
import { atom, useAtom } from 'jotai';

export const drawerManager = atom(false);

export const GiftCardsTable = () => {
  const [newTimeDrawerOpen, setNewTimeDrawerOpen] = useAtom(drawerManager);
  const theme = useTheme();
  const isMatch = useMediaQuery(theme.breakpoints.down('lg'));

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'start',
          width: '100%'
        }}
      >
        <GiftCardFilter />
        <Box sx={{ flex: 1 }}
          pb={40}
        >
          <TableOverview />
        </Box>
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
            size={!isMatch ? 'large' : 'medium'}
            count={4}
            defaultPage={0}
            shape='rounded'
          />
          {/* <AddBottomButton onclick={() => setNewTimeDrawerOpen(true)} /> */}
        </Box>
        <NewGiftCardDrawer open={newTimeDrawerOpen} onClose={() => setNewTimeDrawerOpen(false)} />
      </Box>
    </>
  );
};
