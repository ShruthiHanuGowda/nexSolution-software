import {
  Body2,
  Box,
} from '@flyksoft/design';
import {
  Tab,
  Tabs,
} from '@flyksoft/design/components';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { WYSEditor } from '@flyksoft/modules/Components';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { UpdateMessageSettingsTextPartsApi } from 'apis/settings/messageSetting/Appointment Booked/AppointmentBookedApi';
import { useSetAtom } from 'jotai';
import React, { Dispatch, SetStateAction, useState } from 'react';
import { Message } from '../Message/Message';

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

interface ICustomizationProps {
  message: string;
  setTextMessage: Dispatch<SetStateAction<string | undefined>>;
  textMessage: string | undefined;
  onClose: () => void;
  feild: any
}

export const Customization: React.FC<ICustomizationProps> = (props) => {
  const [value, setValue] = useState(0);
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
    <Box mt={4} sx={{
      borderTop: '10px solid #E0DDEE !important',
      border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
      borderRadius: (theme: any) => theme.spacing(1.5),
      boxShadow: (theme: any) => theme.shadows[11],
      backgroundColor: 'white',
    }} p={2}>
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
          <Body2 mt={3} mb={2} sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
            Additional Text
          </Body2>
          <WYSEditor placeholder={undefined} onChange={props.setTextMessage} value={props.textMessage} />
        </Box>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <Box m={2}>
          <Message
            text={props.message + props.textMessage}
          />
        </Box>
      </CustomTabPanel>
      <Box
        sx={{
          display: 'flex',
          gap: 2,
          pt: 0,
          justifyContent: 'flex-end'
        }}
        textAlign={"start"}
      >
        <Button
          sx={{ px: 5 }}
          variant='outlined'
          onClick={() => props.onClose()}
        >
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 6 }}
          variant='contained'
          onClick={async () => {

            try {
              await UpdateMessageSettingsTextPartsApi({ field: props.feild, message: String(props.textMessage) })
              alert("no handler")
              setAlert({
                open: true,

                message: `save successfully!`,
                severity: 'success',
              });
            } catch (error) {

            }


          }}
        >
          Save
        </Button>
      </Box>
    </Box>

  )
}