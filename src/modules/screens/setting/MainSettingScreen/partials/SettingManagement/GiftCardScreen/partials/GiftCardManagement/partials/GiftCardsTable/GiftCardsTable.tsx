import { Box } from '@flyksoft/design';
import { useMediaQuery, useTheme } from '@mui/material';
import { atom, useAtom } from 'jotai';
import { GiftCardFilter } from './partials/GiftCardFilter/GiftCardFilter';
import { NewGiftCardDrawer } from './partials/NewGiftCardDrawer/NewGiftCardDrawer';
import { TableOverview } from './partials/TableOverview/TableOverview';

export const drawerManager = atom(false);
export const giftCardEditingAccess = atom({ showModal: false, giftId: '' });

export const GiftCardsTable = () => {
  const [newTimeDrawerOpen, setNewTimeDrawerOpen] = useAtom(drawerManager);
  const [giftCardEditing, setgiftCardEditing] = useAtom(giftCardEditingAccess);
  const theme = useTheme();
  const isMatch = useMediaQuery(theme.breakpoints.down('lg'));

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'start',
          width: '100%',
        }}
      >
        <Box sx={{ flex: 1 }}>
          <TableOverview refech={!newTimeDrawerOpen} />
        </Box>

        <NewGiftCardDrawer
          open={newTimeDrawerOpen || giftCardEditing.showModal}
          onClose={() => { setNewTimeDrawerOpen(false); setgiftCardEditing({ ...giftCardEditing, showModal: false }) }}
          Editing={giftCardEditing}

        />
      </Box>
    </>
  );
};
