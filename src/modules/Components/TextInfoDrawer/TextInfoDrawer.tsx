import {
  Body2,
  Box,
  ButtonBase,
  Drawer,
  Subtitle2,
} from '@flyksoft/design';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { CloseSvg, EditSvg } from '@flyksoft/icons/svg';
import { sendText } from '@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/MessageSetting/AppointmentBooked/AppointmentBooked';
import { useSetAtom } from 'jotai';
import { FunctionComponent, useState } from 'react';
import { Customization } from './Customization';
import { Info } from './Info';

interface ITextInfoDrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  message: string;
  configElements?: React.ReactNode;
  data: { category: number | null; includeFormRequest?: boolean; message?: string | undefined; };
  field: string
}

export const TextInfoDrawer: FunctionComponent<ITextInfoDrawerProps> = (
  props
) => {
  const [customize, setCustomize] = useState(false);
  const [textMessage, setTextMessage] = useState(props.data.message);
  const sendTexthandler = useSetAtom(sendText);

  const list = () => (
    <Box
      sx={{
        pl: { lg: 3, xs: 2 },
        pt: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
        overflow: 'scroll',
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
          <Subtitle2 ml={2}>{props.title}</Subtitle2>
        </Box>
      </Box>
      {props.configElements}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
        mt={4}
      >
        {!customize ? <Button
          sx={{
            borderRadius: (theme) => theme.spacing(1.5),
            backgroundColor: (theme: any) => theme.palette.background.paper,
            border: (theme: any) =>
              `1px solid ${theme.palette.grey[400]} !important`,
            color: 'black !important',
            p: 0.3,
            py: .5,
            pl: 2,
            pr: 2,
            fontSize: '16px !important',
          }}
          variant='outlined'
          size='small'
          startIcon={<EditSvg />}
          onClick={() => setCustomize(true)}
        >
          Customize
        </Button> : <Box>&nbsp;</Box>}
        <Body2 fontSize={16} fontWeight={600} sx={{
          color: '#5546A0',
          borderBottom: '1px solid #5546A0',
          cursor: 'pointer'
        }}
          onClick={() => sendTexthandler({ type: 'text', open: true, field: props.field === "secondReminderText" ? "appoinetmentBooked.secondReminderText" : props.field === "confirmationText" ? "appoinetmentBooked.confirmationText" : "appointmentBooked.firstReminderText" })}>
          Send a test
        </Body2>
      </Box>
      {customize ? <Customization message={props.message} setTextMessage={setTextMessage} textMessage={textMessage} onClose={props.onClose}
        feild={props.field === "secondReminderText" ? "appoinetmentBooked.secondReminderText" : props.field === "confirmationText" ? "appoinetmentBooked.confirmationText" : "appointmentBooked.firstReminderText"} /> : <Info message={props.message} textMessage={textMessage} />}
    </Box>
  );
  return (
    <>
      <div>
        <Drawer
          sx={{
            '.MuiPaper-root': {
              width: { lg: '660px', xs: '100%' },
              overflow: 'scroll',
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
