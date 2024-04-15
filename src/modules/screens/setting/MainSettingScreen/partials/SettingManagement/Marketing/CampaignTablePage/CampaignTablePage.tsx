import { useState } from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
import { MarketingSidebar } from '../MarketingSidebar/MarketingSidebar';
import { useTheme } from '@mui/system';
import {
  Button,
  Box,
  Grid,
  Body2
} from '@flyksoft/design/components';
import { Modal } from '@flyksoft/design';
import { CampaignTable } from './CampaignTable/CampaignTable';
const CONTENTS = [1, 2, 3, 4, 5, 6, 7]

export const MarketingCampaignTablePage = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const [templateModalOpen, setTemplateModalOpen] = useState(false)
  const theme = useTheme();

  return (
    <>
      <Grid
        container
        sx={{
          border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
          borderRadius: (theme: any) => theme.spacing(4.5),
          boxShadow: (theme: any) => theme.shadows[11],
          backgroundColor: (theme: any) => theme.palette.grey[100],
          overflow: 'hidden',
          mr: { lg: 3, xs: 2 },
          ml: { lg: 3, xs: 2 },
          width: 'auto',
          justifyContent: {
            xs: 'center',
            lg: 'start',
          },
        }}
      >
        {matches && (
          <Grid item xl={2.5} lg={3} md={3}>
            <MarketingSidebar />
          </Grid>
        )}
        <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} >
          <CampaignTable />
        </Grid>
      </Grid>
    </>
  );
};
