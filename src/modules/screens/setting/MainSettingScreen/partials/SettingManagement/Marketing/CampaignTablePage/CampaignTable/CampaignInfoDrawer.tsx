import { useState, FunctionComponent } from 'react';
import {
  Body2,
  Box,
  ButtonBase,
  Drawer,
  Subtitle2,
  Grid,
  Tab,
  Tabs,
  Button
} from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';
import SalonImage from '../../../../../../../../../../public/SalonImage.jpg'
import { ContentDrawer } from './DrawerSections/Content';
import { Recipients } from './DrawerSections/Recipients';
import { DropMenue } from '@flyksoft/modules/Components';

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

export const CampaignInfoDrawer: FunctionComponent<any> = (
  props
) => {
  const [value, setValue] = useState(0);
  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  function a11yProps(index: number) {
    return {
      id: `simple-tab-${index}`,
      'aria-controls': `simple-tabpanel-${index}`,
    };
  }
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
          <Subtitle2>Campaign Details</Subtitle2>
        </Box>
        <DropMenue />
      </Box>
      <Body2 fontSize={20} fontWeight={500}>
        Test
      </Body2>
      <Body2 mt={2} sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
        <Box mr={1} sx={{
          width: '1rem', height: '1rem', backgroundColor: '#1B9F47', borderRadius: '10rem'
        }}>

        </Box>
        Sent on Saturday Feb 10, 2024, 11:30 AM
      </Body2>
      <Grid item lg={12}>
        <Box sx={{ width: '100%', pb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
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
            <ContentDrawer type={props.type} />
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            <Recipients />
          </CustomTabPanel>
        </Grid>
      </Grid>

    </Box >
  );
  return (
    <>
      <div>
        <Drawer
          sx={{
            '.MuiPaper-root': {
              width: { lg: '560px', xs: '100%' },
              overflow: 'hidden'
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
