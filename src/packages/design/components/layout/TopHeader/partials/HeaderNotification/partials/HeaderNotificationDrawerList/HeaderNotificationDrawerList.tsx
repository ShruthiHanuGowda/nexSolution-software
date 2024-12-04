import { FunctionComponent } from 'react';
import {
  useAcceptAppointment,
  useRejectAppointment,
} from 'apis/Appointment/AppointmentApi';

import {
  Avatar,
  Body1,
  Body2,
  Box,
  Button,
  H6,
  ListItem,
} from '@flyksoft/design';

import { HeaderNotificationDrawerListProps } from './HeaderNotificationDrawerList.type';

export const HeaderNotificationDrawerList: FunctionComponent<
  HeaderNotificationDrawerListProps
> = (props) => {
  const accept = useAcceptAppointment(props.id);
  const reject = useRejectAppointment(props.id);

  
  return (
    <>
      <ListItem
        sx={{
          borderBottom: (theme) => `1px solid ${theme.palette.grey[300]}`,
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          p: { lg: '32px 24px 8px 32px', xs: '16px 20px 8px 16px' },
        }}
        key='test'
        disablePadding
      >
        <Box
          sx={{
            display: 'flex',
            width: '100%',
            gap: 2,
          }}
        >
          <Avatar
            sx={{
              width: {
                lg: '65px',
                xs: '48px',
              },
              height: {
                lg: '65px',
                xs: '48px',
              },
            }}
            alt='Remy Sharp'
            src={props.src}
          />
          <Box>
            <Box
              sx={{
                display: 'grid',
                gap: 1,
              }}
            >
              <Body1
                sx={{ fontSize: { lg: '16px', xs: '12px' }, fontWeight: '500' }}
              >
                {props?.title}
              </Body1>

              <Body2
                sx={{ fontSize: { lg: '14px', xs: '10px' }, fontWeight: '400' }}
              >
                {props.code}
              </Body2>
            </Box>
            {!props.hideAction && (
              <Box sx={{ alignSelf: 'center', display: 'flex', gap: 2, pt: 2 }}>
                <Button
                  size='small'
                  variant='contained'
                  color='error'
                  onClick={() => {
                    reject.mutate();
                  }}
                >
                  Reject
                </Button>
                <Button
                  size='small'
                  variant='contained'
                  color='success'
                  onClick={() => {
                    accept.mutate();
                  }}
                >
                  Accept
                </Button>
              </Box>
            )}
          </Box>
        </Box>

        <H6
          sx={{
            alignSelf: 'end',
            color: (theme) => theme.palette.text.secondary,
            fontSize: { lg: '16px', xs: '14px' },
          }}
        >
          {props.time}
        </H6>
      </ListItem>
    </>
  );
};
