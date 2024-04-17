import { useState } from 'react'
import { useMediaQuery, useTheme } from '@mui/material';
import { Box } from '@flyksoft/design';
import { TableOverview } from './TableOverview';
import { AddBottomButton } from '@flyksoft/modules/Components';
import { CampaignDrawerAndFilter } from './CampaignDrawerAndFilter';
import { CampaignInfoDrawer } from './CampaignInfoDrawer';
export const CampaignTable = () => {
  const theme = useTheme();
  const isMatch = useMediaQuery(theme.breakpoints.down('lg'));
  const [campaignInfoOpen, setCampaignInfoOpen] = useState<boolean>(false)
  const [type, setType] = useState<string>('email')
  return (
    <>
      <Box>
        <CampaignDrawerAndFilter />
        <Box sx={{ flex: 1 }}>
          <TableOverview onClickDetail={(type) => { setCampaignInfoOpen(true); setType(type) }} />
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
          <Box>
          </Box>
          <AddBottomButton onclick={() => { }} />
        </Box>
      </Box>
      <CampaignInfoDrawer
        open={campaignInfoOpen}
        onClose={() => setCampaignInfoOpen(false)}
        type={type}
      />
    </>
  );
};
