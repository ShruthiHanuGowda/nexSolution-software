import {
  Body2,
  Box,
  ButtonBase,
  Drawer,
  Subtitle2,
} from '@flyksoft/design';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { CloseSvg, EditSvg } from '@flyksoft/icons/svg';
import { useSetAtom } from 'jotai';
import { FunctionComponent, useState } from 'react';
import { sendText } from '../../ScheduleReschedule';
import { Customization } from './Customization';
import { Info } from './info';

export const EmailConfirmationDrawer: FunctionComponent<{ open: boolean, onClose: () => void, data: { category: number | null; message?: string | undefined; }; }> = (
  props
) => {
  const [customize, setCustomize] = useState(false);
  const sendTexthandler = useSetAtom(sendText);

  const [textMessage, setTextMessage] = useState(props.data.message)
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
          <Subtitle2 ml={1} fontSize={20} fontWeight={500}>Email to customer to request confirmation</Subtitle2>
        </Box>
      </Box>
      <Box mt={-3} mb={2} sx={{ backgroundColor: "#E0E0E0", width: '100%', height: '2px' }}>
      </Box>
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
          onClick={() => sendTexthandler({ type: 'email', open: true, field: 'appointmentBooked.emailConfirmation' })}
        >
          Send a test
        </Body2>
      </Box>
      {
        customize ? <Customization textMessage={textMessage} setTextMessage={setTextMessage} onClose={props.onClose} /> : <Info textMessage={textMessage} />
      }
    </Box >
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
