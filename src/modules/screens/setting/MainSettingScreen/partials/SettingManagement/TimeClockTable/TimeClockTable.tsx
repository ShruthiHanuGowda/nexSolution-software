import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { useMediaQuery, useTheme } from '@mui/material';
import { Box, Pagination } from '@flyksoft/design';
import { TableOverview } from './partials/TableOverview/TableOverview';
import { TimeDrawerAndFilter } from './partials/TimeDrawerAndFilter/TimeDrawerAndFilter';
import { AddBottomButton } from '@flyksoft/modules/Components';
import { NewTimeDrawer } from './partials/NewTimeDrawer/NewTimeDrawer';

export const TimeClockTable = () => {
  const [newTimeDrawerOpen, setNewTimeDrawerOpen] = useState(false);
  const theme = useTheme();
  const isMatch = useMediaQuery(theme.breakpoints.down('lg'));

  return (
    <>
      <Box
        sx={{
          borderRadius: (theme) => theme.spacing(2.5),
          boxShadow: (theme) => theme.shadows[11],
          backgroundColor: (theme) => theme.palette.grey[100],
          border: (theme) => `1.5px solid ${theme.palette.grey[300]}`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'start',
        }}
        m={4}
      >
        <TimeDrawerAndFilter />
        <Box sx={{ flex: 1 }}>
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
          <AddBottomButton onclick={() => setNewTimeDrawerOpen(true)} />
        </Box>
        <NewTimeDrawer open={newTimeDrawerOpen} onClose={() => setNewTimeDrawerOpen(false)} />
      </Box>
    </>
  );
};
