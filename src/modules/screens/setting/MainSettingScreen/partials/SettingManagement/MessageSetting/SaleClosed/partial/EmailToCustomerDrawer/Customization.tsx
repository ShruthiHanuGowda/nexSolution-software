import { useState } from 'react';
import { Body2, Box } from '@flyksoft/design';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { EditSvg } from '@flyksoft/icons/svg';
import { WYSEditor } from '@flyksoft/modules/Components';
import { Typography } from '@flyksoft/design';
import { Tab, Tabs } from '@flyksoft/design/components';
import { Message } from '@flyksoft/modules/Components/Message/Message';
import { ROUTES } from '@flyksoft/routes/router';
import { useNavigate } from 'react-router-dom';

function CustomTabPanel(props: any) {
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
export const Customization = () => {
  const [value, setValue] = useState(0);
  const Navigate = useNavigate();
  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  function a11yProps(index: number) {
    return {
      id: `simple-tab-${index}`,
      'aria-controls': `simple-tabpanel-${index}`,
    };
  }
  return (
    <Box
      mt={4}
      sx={{
        borderTop: '10px solid #E0DDEE !important',
        border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
        borderRadius: (theme: any) => theme.spacing(1.5),
        boxShadow: (theme: any) => theme.shadows[11],
        backgroundColor: 'white',
      }}
      p={2}
    >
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
        <Tab label='Customize' {...a11yProps(0)} />
        <Tab label='Preview' {...a11yProps(1)} />
      </Tabs>
      <CustomTabPanel value={value} index={0}>
        <Box my={2}>
          <Typography mt={1}>
            <span>
              Please note: If you'd like to customize the cancellation policy,
              go to the
            </span>
            <span
              style={{
                color: '#5546A0',
                width: 'fit-content',
                borderBottom: '1px solid #5546A0',
                marginLeft: '3px',
              }}
              onClick={() =>
                Navigate(
                  ROUTES.SETTING_MESSAGE_SETTING_APPOINTMENT_CANCELLED.main.href
                )
              }
            >
              Cancellation Setting
            </span>
          </Typography>
          <Body2
            mt={3}
            mb={2}
            sx={{ color: '#808080' }}
            fontWeight={500}
            fontSize={14}
          >
            Additional Text
          </Body2>
          <WYSEditor
            placeholder={undefined}
            onChange={() => {}}
            value={undefined}
          />
        </Box>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <Box my={4} ml={2}>
          <Message
            text='Your appointment starts soon. When you arrive, please wait outside and check in here:
https://flyksoft.com/vnj902'
          />
        </Box>
      </CustomTabPanel>
      <Box
        sx={{
          display: 'flex',
          gap: 2,
          pt: 0,
          justifyContent: 'flex-end',
        }}
        textAlign={'start'}
      >
        <Button sx={{ px: 5 }} variant='outlined' onClick={() => {}}>
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 6 }}
          variant='contained'
          onClick={() => {}}
        >
          Save
        </Button>
      </Box>
    </Box>
  );
};
