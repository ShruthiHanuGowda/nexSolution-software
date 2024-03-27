import { useState } from 'react';

import { Body2, Box } from '@flyksoft/design/components';
import { Grid } from '@flyksoft/design/components/importer';

import { TimeLineDrawer } from './partials/TimeLineDrawer/TimeLineDrawer';
import { TimeLineTable } from './partials';

export const TimeLineEntryBox = ({ timeLine }) => {
  const [openNewNoteDrawer, setOpenNewNoteDrawer] = useState(false);

  return (
    <>
      <Box
        sx={{
          mt: { lg: 5, xs: 2 },
          backgroundColor: (theme) => theme.palette.background.paper,
          py: 2,
          px: { lg: 4, xs: 2 },
          display: 'grid',
          gap: { lg: 3, xs: 2 },
          borderRadius: (theme) => theme.spacing(1.3),
          boxShadow: (theme) => theme.shadows[15],
        }}
      >
        <Grid item>
          <Body2 fontWeight={500} fontSize={14} sx={{ color: '#808080' }}>
            {timeLine?.date} . Note
          </Body2>
        </Grid>
        <Grid item>
          <TimeLineTable
            timeLine={timeLine}
            openDrawer={() => setOpenNewNoteDrawer(true)}
          />
        </Grid>
      </Box>
      <TimeLineDrawer
        open={openNewNoteDrawer}
        onClose={() => setOpenNewNoteDrawer(false)}
      />
    </>
  );
};
