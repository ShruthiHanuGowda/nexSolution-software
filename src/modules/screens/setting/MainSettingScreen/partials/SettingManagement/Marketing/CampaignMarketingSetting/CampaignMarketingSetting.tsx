import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';
import {
  useCreateCampaign,
  useEditCampaign,
} from 'apis/settings/Marketing/Marketing';
import { useAtom } from 'jotai';
import { useEffect } from 'react';
import { useNavigate } from 'react-router';

import { Box, Button, Grid } from '@flyksoft/design/components';
import { ROUTES } from '@flyksoft/routes/router';

import { campaignFilterAtom } from '../EmailAndTextMarketing/EmailAndTextMarketing';
import { MarketingSidebar } from '../MarketingSidebar/MarketingSidebar';

import { CampaignInfo } from './partials/CampaignInfo/CampaignInfo';
import { SendCampaignTime } from './partials/SendCampaignTime/SendCampaignTime';

const CampaignMarketingSetting = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const navigate = useNavigate();
  const [campaignFilter, setCampaignFilter] = useAtom(campaignFilterAtom);
  const {
    handleCreateCampaign,
    isLoading: createCampaignLoading,
    isSuccess,
  } = useCreateCampaign();
  const {
    handleEditCampaign,
    isLoading: editIsLoading,
    isSuccess: editIsSuccess,
  } = useEditCampaign(campaignFilter.id);
  const handleSave = () => {
    const sendFinalCampaignObject = {
      ...campaignFilter,
      filter: {
        ...campaignFilter.filter,
        onDate: campaignFilter?.filter?.onDate?.startDate
          ? campaignFilter?.filter?.onDate
          : null,
        profileCreatedOn: campaignFilter.filter?.profileCreatedOn?.startDate
          ? campaignFilter?.filter?.profileCreatedOn
          : null,
        hadFirstAppointmentOn: campaignFilter?.filter?.hadFirstAppointmentOn
          ?.startDate
          ? campaignFilter?.filter?.hadFirstAppointmentOn
          : null,
      },
    };
    if (campaignFilter?.edit) {
      handleEditCampaign(sendFinalCampaignObject);
    } else {
      handleCreateCampaign(sendFinalCampaignObject);
    }
  };

  useEffect(() => {
    if (isSuccess) {
      navigate(ROUTES.SETTING_MARKETING_CAMPAIGN_TABLE.main.href);
    }
  }, [isSuccess]);

  useEffect(() => {
    if (editIsSuccess) {
      navigate(`${ROUTES.SETTING_MARKETING_CAMPAIGN_TABLE.main.href}`);
    }
  }, [editIsSuccess]);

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
                  sx={{ px: 4 }}
                  variant='contained'
                  disabled={createCampaignLoading || editIsLoading}
                  onClick={() => handleSave()}
                >
                  {campaignFilter?.edit ? 'Edit' : 'Send'}
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default CampaignMarketingSetting;