import { atom, useAtom } from 'jotai';

import { Box, H5 } from '@flyksoft/design/components';
import { CloseSvg } from '@flyksoft/icons/svg';

export const filterInvoicesDrawerAtom = atom(false);
export const FilterInvoicesDrawer = () => {
  const [openFilter, setOpenFilter] = useAtom(filterInvoicesDrawerAtom);

  return (
    <Box
      sx={{
        borderLeft: (theme) => `1px solid ${theme.palette.grey[400]}`,
        borderBottom: (theme) => `1px solid ${theme.palette.grey[400]}`,
        boxShadow: (theme) => theme.shadows[9],
        backgroundColor: (theme) => theme.palette.background.paper,
        height: 'calc(100vh - 120px)',
        overflow: 'auto',
        position: 'absolute',
        top: 110,
        right: 22,
        zIndex: 100,
        width: 390,
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '0 25px 25px 0',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', p: 2 }}>
        <CloseSvg
          sx={{ mr: 2, width: '24px', cursor: 'pointer' }}
          onClick={() => {
            setOpenFilter(false);
          }}
        />
        <H5>Filter</H5>
      </Box>

      {/* <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          gap: 2,
          py: 4,
          mt: 'auto',
        }}
      >
        <Button onClick={() => props.onClose()} variant='outlined'>
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 4 }}
          variant='contained'
        >
          Apply
        </Button>
      </Box> */}
    </Box>
  );
};
