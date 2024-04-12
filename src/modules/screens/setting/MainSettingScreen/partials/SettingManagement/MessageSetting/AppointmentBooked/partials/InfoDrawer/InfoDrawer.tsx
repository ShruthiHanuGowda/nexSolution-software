import { useState, FunctionComponent } from 'react';
import {
  Body2,
  Box,
  ButtonBase,
  Drawer,
  Subtitle2,
  Grid,
} from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';
import { DropMenue } from '@flyksoft/modules/Components';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Switch } from '@flyksoft/design/components/importer';

export const InfoDrawer: FunctionComponent<{ open: boolean, onClose: () => void }> = (
  props
) => {
  const [sendForAppointment, setSendForAppointment] = useState(false);
  const [sendForBooked, setSendForBooked] = useState(false);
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
          <Subtitle2>Email to customer with appointment info</Subtitle2>
        </Box>

      </Box>
      <Box>
        <FormControlLabel
          sx={{
            marginTop: ' .5rem',
            '& .MuiTypography-root': {
              fontSize: '14px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch
              defaultChecked={true}
              sx={{ mr: 2 }}
              size='medium'
              checked={sendForAppointment}
              onChange={() => setSendForAppointment(!sendForAppointment)}
            />
          }
          label='Send for appointments booked online (always required)'
        />
        <FormControlLabel
          sx={{
            marginTop: ' .5rem',
            '& .MuiTypography-root': {
              fontSize: '14px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch
              defaultChecked={true}
              sx={{ mr: 2 }}
              size='medium'
              checked={sendForBooked}
              onChange={() => setSendForBooked(!setSendForBooked)}
            />
          }
          label='Send for appointments booked by a employee member'
        />
      </Box>
    </Box>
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
