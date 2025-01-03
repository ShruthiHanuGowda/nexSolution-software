import { Box } from '@flyksoft/design';
import { atom, useAtom } from 'jotai';
import { TableOverview } from './partials/TableOverview/TableOverview';
export const drawerManager = atom(false);
export const giftCardEditingAccess = atom({ showModal: false, giftId: '' });

const GiftCardsTable = () => {
  const [newTimeDrawerOpen, setNewTimeDrawerOpen] = useAtom(drawerManager);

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

      </Box>
    </>
  );
};
export default GiftCardsTable;