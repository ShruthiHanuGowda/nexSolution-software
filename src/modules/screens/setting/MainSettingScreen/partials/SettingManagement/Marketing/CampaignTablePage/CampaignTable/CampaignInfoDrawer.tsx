import { Skeleton } from '@mui/material';
import {
  useDuplicateCampaign,
  useGetCampaignDetails,
} from 'apis/settings/Marketing/Marketing';
import moment from 'moment';
import { FunctionComponent, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  Body2,
  Box,
  ButtonBase,
  Drawer,
  Grid,
  Subtitle2,
  Tab,
  Tabs,
} from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';
import { DropMenue } from '@flyksoft/modules/Components';
import { ROUTES } from '@flyksoft/routes/router';

import { ContentDrawer } from './DrawerSections/Content';
import { Recipients } from './DrawerSections/Recipients';

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role='tabpanel'
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <>{children}</>}
    </div>
  );
}

export const CampaignInfoDrawer: FunctionComponent<any> = (props) => {
  const [value, setValue] = useState(0);
  console.log('campaignID: ', props.campaignId);
  const { campaignDetail, isLoading: campaignDetailIsLoading } =
    useGetCampaignDetails(props.campaignId);
  console.log('campaignDetail: ', campaignDetail);
  const navigate = useNavigate();
  const {
    handleDuplicateCampaign,
    isLoading: duplicateIsLoading,
    isSuccess: duplicateIsSuccess,
  } = useDuplicateCampaign();
  useEffect(() => {
    if (duplicateIsSuccess) {
      navigate(ROUTES.SETTING_MARKETING_CAMPAIGN_TABLE.main.href);
    }
  }, [duplicateIsSuccess]);
  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  function a11yProps(index: number) {
    return {
      id: `simple-tab-${index}`,
      'aria-controls': `simple-tabpanel-${index}`,
    };
  }

  const DropMenueItems = [
    {
      lable: 'Duplicate',
      onClick: () => handleDuplicateCampaign(props.campaignId),
    },
  ];
  const list = () => (
    <Box
      sx={{
        pl: { lg: 3, xs: 2 },
        pt: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
        overflow: 'hidden',
      }}
      role='presentation'
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 3,
          pb: { lg: 5, xs: 4 },
        }}
      >
        <Box sx={{ display: 'flex' }}>
          <ButtonBase onClick={props.onClose}>
            <CloseSvg />
          </ButtonBase>
          <Subtitle2 ml={2} fontWeight={400} fontSize={20}>
            Campaign Details
          </Subtitle2>
        </Box>
        <DropMenue items={DropMenueItems} verticalMenueSvg={false} />
      </Box>
      {campaignDetailIsLoading || duplicateIsLoading ? (
        <Box ml={2}>
          <Skeleton height={30} width={100} />
        </Box>
      ) : (
        <>
          <Body2 fontSize={20} fontWeight={500}>
            {campaignDetail?.name}
          </Body2>
          <Body2
            mt={2}
            sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}
          >
            <Box
              mr={1}
              sx={{
                width: '1rem',
                height: '1rem',
                backgroundColor: '#1B9F47',
                borderRadius: '10rem',
              }}
            ></Box>
            Sent on Saturday{' '}
            {moment(campaignDetail?.schedule?.date).format('MMM DD YYYY')}-
            {moment(campaignDetail?.schedule?.time, 'HH:mm:ss').format(
              'h:mm A'
            )}
          </Body2>
        </>
      )}
      {campaignDetailIsLoading || duplicateIsLoading ? (
        <Box ml={2}>
          <Skeleton width={300} height={40} />
        </Box>
      ) : (
        <Grid item lg={12}>
          <Box
            sx={{
              width: '100%',
              pb: 3,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'end',
            }}
          >
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <Tabs
                sx={{
                  width: { lg: '240px', xs: '100%' },
                  pt: 3,
                  '.MuiTabs-indicator': {
                    height: 3,
                  },
                  '.MuiTabs-flexContainer': {
                    borderBottom: 0,
                  },
                }}
                value={value}
                onChange={handleChange}
                aria-label='basic tabs example'
              >
                <Tab label='Content' {...a11yProps(0)} />
                <Tab label='Recipients' {...a11yProps(1)} />
              </Tabs>
            </Box>
          </Box>
          <Grid item>
            <CustomTabPanel value={value} index={0}>
              <ContentDrawer type={campaignDetail?.deliveryMethod} content={campaignDetail?.content} />
            </CustomTabPanel>
            <CustomTabPanel value={value} index={1}>
              {
                campaignDetail?.recipients.length ?
                  <Recipients recipients={campaignDetail?.recipients} />
                  : <Body2 ml={1} fontSize={15} fontWeight={400}>
                    No customer yet.
                  </Body2>
              }
            </CustomTabPanel>
          </Grid>
        </Grid>
      )}
    </Box>
  );
  return (
    <>
      <div>
        <Drawer
          sx={{
            '.MuiPaper-root': {
              width: { lg: '560px', xs: '100%' },
              overflow: 'hidden',
            },
          }}
          anchor='right'
          open={props.open}
          onClose={props.onClose}
        >
          {list()}
        </Drawer>
      </div>
    </>
  );
};
