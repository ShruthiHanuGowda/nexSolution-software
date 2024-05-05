import { useState } from 'react';
import { Avatar, IconButton, Menu, MenuItem } from '@mui/material';
import { useGetAppointmentDetails } from 'apis/Appointment/AppointmentApi';
import { atom, useAtom } from 'jotai';

import { Body2, Box, Divider, H5 } from '@flyksoft/design/components';
import {
  ArrowLeft,
  EditSvg,
  MessageSvg,
  MoreDotsSvg,
} from '@flyksoft/icons/svg';
import { CallSvg } from '@flyksoft/icons/svg/common/CallSvg';

export const appointmentInfoDrawerAtom = atom('');
export const AppointmentInfoDrawer = () => {
  const [appointmentInfoDrawer, setAppointmentInfoDrawer] = useAtom(
    appointmentInfoDrawerAtom
  );

  const { data: appointmentDetails } = useGetAppointmentDetails(
    appointmentInfoDrawer
  );

  //   const selectedWaitlist = useAtomValue(selectedWaitlistAtom);
  const [anchorEl, setAnchorEl] = useState(null);
  //   const setAlert = useSetAtom(alertAtom);
  //   const setWaitListModal = useSetAtom(waitlistDrawerModalAtom);

  //   const deleteWaitlist = useDeleteWaitlist();
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleRemove = () => {
    // deleteWaitlist.mutate(selectedWaitlist, {
    //   onSuccess: () => {
    //     setAlert({
    //       open: true,
    //       message: 'Waitlist successfully deleted!',
    //       severity: 'success',
    //     });
    //     setWaitListModal(true);
    //     props.onClose();
    //   },
    // });

    setAnchorEl(null);
  };
  return (
    <Box
      sx={{
        borderLeft: (theme) => `1px solid ${theme.palette.grey[400]}`,
        borderBottom: (theme) => `1px solid ${theme.palette.grey[400]}`,
        boxShadow: (theme) => theme.shadows[9],
        backgroundColor: (theme) => theme.palette.background.paper,
        height: 'calc(100vh - 120px)',
        overflow: 'auto',
        position: 'absolute',
        top: 110,
        right: 22,
        zIndex: 100,
        width: 390,
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '0 25px 25px 0',
      }}
    >
      <Box sx={{ flex: 1 }}>
        {/* <Box sx={{ display: 'flex', p: 3, alignItems: 'center' }}>
          <CloseSvg
            sx={{ mr: 1, width: '24px', cursor: 'pointer' }}
            onClick={() => {
              setAppointmentInfoDrawer(false);
            }}
          />
          <H5>Appointment</H5>
              </Box> */}
        <Box sx={{ flex: 1 }}>
          <Box
            sx={{
              display: 'flex',
              p: 3,
              justifyContent: 'space-between',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <ArrowLeft
                sx={{ mr: 2, width: '24px', cursor: 'pointer' }}
                onClick={() => {
                  //   setWaitListModal(true);
                  setAppointmentInfoDrawer('');
                }}
              />
              <H5>Waitlist Entry</H5>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <IconButton
                sx={{
                  mr: 2,
                  '&.MuiButtonBase-root': {
                    border: 'unset',
                    boxShadow: 'unset',
                  },
                }}
                onClick={handleClick}
              >
                <MoreDotsSvg />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                keepMounted
                open={Boolean(anchorEl)}
                onClose={handleClose}
              >
                <MenuItem onClick={handleRemove}>Remove</MenuItem>
              </Menu>
              <EditSvg />
            </Box>
          </Box>
          <Divider />
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 3,
              p: 3,
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                width: '100%',
              }}
            >
              <Avatar
                sx={{
                  width: 66,
                  height: 66,
                  mr: 2,
                }}
                alt='customer'
              />
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  width: '100%',
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1,
                  }}
                >
                  <Body2 sx={{ fontSize: '16px', fontWeight: '600' }}>
                    {appointmentDetails?.customer?.firstName}{' '}
                    {appointmentDetails?.customer?.lastName}
                  </Body2>
                </Box>
                {/* <TrashSvg
              fill='#808080'
              onClick={
                () => {
                  setCustomer(null);
                  setWaitlistFilter({
                    ...waitlistFilter,
                    customer: '',
                  });
                }
              }
            /> */}
              </Box>
            </Box>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <MessageSvg />
              <Body2
                sx={{
                  fontSize: '14px',
                  fontWeight: '500',
                }}
              >
                {appointmentDetails?.customer?.email}
              </Body2>
            </Box>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <CallSvg />
              <Body2
                sx={{
                  fontSize: '14px',
                  fontWeight: '500',
                }}
              >
                {appointmentDetails?.customer?.phone?.prefix}-
                {appointmentDetails?.customer?.phone?.number}
              </Body2>
            </Box>
          </Box>

          <Divider />
          {appointmentDetails?.services?.map((item) => (
            <>
              <Box
                sx={{ display: 'flex', flexDirection: 'column', p: 3, gap: 2 }}
              >
                <Body2 sx={{ fontSize: '14px', fontWeight: '600' }}>
                  {item?.service?.name}
                </Body2>
                <Box
                  sx={{ display: 'flex', gap: 1, mb: 2, alignItems: 'center' }}
                >
                  <Body2 sx={{ fontSize: '12px', color: '#808080' }}>
                    with
                  </Body2>
                  <Body2
                    sx={{
                      fontSize: '14px',
                      fontWeight: '500',
                      color: '#101010',
                    }}
                  >
                    {item.employee?.name}
                  </Body2>
                </Box>
              </Box>
              <Divider />
            </>
          ))}
          {/* <Box sx={{ display: 'flex', flexDirection: 'column', p: 3, gap: 2 }}>
          <Body2 sx={{ fontSize: '14px', fontWeight: '600' }}>
            {waitlistDetails?.services[0]?.service?.name}
          </Body2>
          <Box sx={{ display: 'flex', gap: 1, mb: 2, alignItems: 'center' }}>
            <Body2 sx={{ fontSize: '12px', color: '#808080' }}>with</Body2>
            <Body2
              sx={{ fontSize: '14px', fontWeight: '500', color: '#101010' }}
            >
              {waitlistDetails?.services[0]?.employee?.name}
            </Body2>
          </Box>
        </Box> */}
          <Divider />
        </Box>
        <Divider />
      </Box>
      <Divider />
    </Box>
  );
};
