import { useState } from 'react'
import { useMediaQuery, useTheme } from '@mui/material';
import { TableOverview } from './TableOverview';
import { AddBottomButton } from '@flyksoft/modules/Components';
import { Box, Pagination } from '@flyksoft/design';

export const DiscountTable = () => {
  const theme = useTheme();
  const isMatch = useMediaQuery(theme.breakpoints.down('lg'));
  const [campaignInfoOpen, setCampaignInfoOpen] = useState<boolean>(false)

  return (
    <>
      <Box>
        {/* <CampaignDrawerAndFilter /> */}
        <Box sx={{ flex: 1 }} pb={40}>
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
          <Box>
          </Box>
          <AddBottomButton onclick={() => setCampaignInfoOpen(true)} />
        </Box>
      </Box>
    </>
  );
};
