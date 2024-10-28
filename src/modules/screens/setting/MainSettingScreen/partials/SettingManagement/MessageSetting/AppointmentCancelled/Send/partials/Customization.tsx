import { Body2, Box, Typography } from '@flyksoft/design';
import { Tab, Tabs } from '@flyksoft/design/components';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { WYSEditor } from '@flyksoft/modules/Components';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { ROUTES } from '@flyksoft/routes/router';
import { UpdateMessageSettingsEmailPartsApi } from 'apis/settings/messageSetting/Appointment Booked/AppointmentBookedApi';
import { useSetAtom } from 'jotai';
import { Dispatch, FC, SetStateAction, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Info } from './info';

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
export const Customization: FC<{
  textMessage: string | undefined;
  setTextMessage: Dispatch<SetStateAction<string | undefined>>;
  onClose: () => void;
}> = ({ textMessage, setTextMessage, onClose }) => {
  console.log("email pending setTextMessage", textMessage)
  const [value, setValue] = useState(0);
  const navigate = useNavigate();
  const setAlert = useSetAtom(alertAtom);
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
          <Body2 fontWeight={400} fontSize={15}>
            Please note:
          </Body2>
          <Typography mt={1}>
            <span style={{ fontSize: 15, fontWeight: 400 }}>
              If you'd like to customize the cancellation policy, go to the
            </span>
            <span
              style={{
                color: '#5546A0',
                width: 'fit-content',
                borderBottom: '1px solid #5546A0',
                marginLeft: '3px',
                cursor: 'pointer',
              }}
              onClick={() =>
                navigate(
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
            onChange={setTextMessage}
            value={String(textMessage)}
          />
        </Box>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <Info textMessage={textMessage} />
      </CustomTabPanel>
      <Box
        sx={{
          display: 'flex',
          gap: 2,
          pt: 0,
          justifyContent: 'flex-end',
          mt: 3,
        }}
        textAlign={'start'}
      >
        <Button
          sx={{ px: 5 }}
          variant='outlined'
          onClick={() => {
            onClose();
          }}
        >
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 6 }}
          variant='contained'
          onClick={async () => {
            try {
              await UpdateMessageSettingsEmailPartsApi({
                field: 'appointmentBooked.sendForAllBookingsEmail',
                message: String(textMessage),
              });
              setAlert({
                open: true,
                message: `Save successfully!`,
                severity: 'success',
              });
            } catch (error) { }
          }}
        >
          Save
        </Button>
      </Box>
    </Box>
  );
};
