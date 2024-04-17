import { useState, FunctionComponent } from 'react';
import {
  Body2,
  Box,
  ButtonBase,
  Drawer,
  Subtitle2,
} from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Switch } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { EditSvg } from '@flyksoft/icons/svg';
import { Message } from '@flyksoft/modules/Components/Message/Message';

export const CancellationTextDrawer: FunctionComponent<{ open: boolean, onClose: () => void }> = (
  props
) => {
  const [sendForAppointment, setSendForAppointment] = useState(false);
  const [sendForBooked, setSendForBooked] = useState(false);
  const [includeFormRequest, setIncludeFormRequest] = useState(false);
  const [customize, setCustomize] = useState(false);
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
          <Subtitle2>Text message to customer with appointment info</Subtitle2>
        </Box>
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
          borderBottom: '1px solid #5546A0'
        }}>
          Send a test
        </Body2>
      </Box>
      <Box mt={3} sx={{
        border: '1px solid #C0C0C0',
        borderRadius: '15px',
        textAlign: 'end',
        minHeight: '300px'
      }} p={10} pt={3} pl={5}>
        <Message text={"You're all set! You have an appointment at test today, March 16 at 10:45 AM. Click here to reschedule or cancel: https://flyksoft.com/vr549"} />
      </Box>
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
