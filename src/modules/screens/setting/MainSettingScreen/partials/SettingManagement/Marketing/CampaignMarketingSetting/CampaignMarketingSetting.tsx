import { useNavigate } from 'react-router';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';
import { useCreateCampaign } from 'apis/settings/Marketing/Marketing';
import { useAtom } from 'jotai';

import { Box, Button, Grid } from '@flyksoft/design/components';

import { campaignFilterAtom } from '../EmailAndTextMarketing/EmailAndTextMarketing';
import { MarketingSidebar } from '../MarketingSidebar/MarketingSidebar';

import { CampaignInfo } from './partials/CampaignInfo/CampaignInfo';
import { SendCampaignTime } from './partials/SendCampaignTime/SendCampaignTime';

export const CampaignMarketingSetting = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const navigate = useNavigate();
  const [campaignFilter, setCampaignFilter] = useAtom(campaignFilterAtom);
  const {
    handleCreateCampaign,
    isLoading: createCampaignLoading,
    isSuccess,
  } = useCreateCampaign();

  const handleSave = () => {
    handleCreateCampaign(campaignFilter);
  };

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
        <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2}>
          <Grid item>
            <Grid
              item
              lg={11}
              sx={{
                width: '550px',
                [theme.breakpoints.down('sm')]: {
                  width: 'auto',
                },
              }}
              direction='column'
            >
              <SendCampaignTime />
              <CampaignInfo />
              <Box
                sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}
              >
                <Button variant='outlined' onClick={() => navigate(-1)}>
                  Cancel
                </Button>
                <Button
                  sx={{ borderRadius: '10px !important', px: 4 }}
                  variant='contained'
                  disabled={createCampaignLoading}
                  onClick={() => handleSave()}
                >
                  Save
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};
