import { useState } from 'react';
import { Avatar, Divider, IconButton, Menu, MenuItem } from '@mui/material';
import { CalendarIcon, ClockIcon } from '@mui/x-date-pickers';
import {
  useDeleteWaitlist,
  useGetWaitlistDetails,
} from 'apis/Waitlist/waitlistApi';
import { useAtomValue, useSetAtom } from 'jotai';

import { Body2, Box, Button, H5 } from '@flyksoft/design/components';
import { ArrowLeft, EditSvg, MessageSvg } from '@flyksoft/icons/svg';
import { MoreDotsSvg } from '@flyksoft/icons/svg/common copy/MoreDotsSvg';
import { CallSvg } from '@flyksoft/icons/svg/common/CallSvg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

import { waitlistDrawerModalAtom } from '../../MainAppointmentScreen';
import { selectedWaitlistAtom } from '../WaitListDrawer';

type WaitListInfoProps = {
  onClose: () => void;
};

export const WaitListInfoDrawer = (props: WaitListInfoProps) => {
  const selectedWaitlist = useAtomValue(selectedWaitlistAtom);
  const [anchorEl, setAnchorEl] = useState(null);
  const setAlert = useSetAtom(alertAtom);
  const setWaitListModal = useSetAtom(waitlistDrawerModalAtom);

  const deleteWaitlist = useDeleteWaitlist();
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleRemove = () => {
    deleteWaitlist.mutate(selectedWaitlist, {
      onSuccess: () => {
        setAlert({
          open: true,
          message: 'Waitlist successfully deleted!',
          severity: 'success',
        });
        setWaitListModal(true);
        props.onClose();
      },
    });
    setAnchorEl(null);
  };
  const { data: waitlistDetails } = useGetWaitlistDetails(selectedWaitlist);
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
                setWaitListModal(true);
                props.onClose();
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
                  {waitlistDetails?.customer?.name}
                </Body2>
              </Box>
              {/* <TrashSvg
                          sx={{
              width: '20px',
              height: '20px',
            }}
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
            <MessageSvg
              sx={{
                width: '16px',
                height: '16px',
              }}
            />
            <Body2
              sx={{
                fontSize: '14px',
                fontWeight: '500',
              }}
            >
              {waitlistDetails?.customer?.email}
            </Body2>
          </Box>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <CallSvg
              sx={{
                width: '16px',
                height: '16px',
              }}
            />
            <Body2
              sx={{
                fontSize: '14px',
                fontWeight: '500',
              }}
            >
              {waitlistDetails?.customer?.phone?.prefix}-
              {waitlistDetails?.customer?.phone?.number}
            </Body2>
          </Box>
        </Box>
        <Divider />
        {waitlistDetails?.requestDates?.map((item) => (
          <>
            <Box
              sx={{ display: 'flex', flexDirection: 'column', p: 3, gap: 2 }}
            >
              <Box
                sx={{ display: 'flex', gap: 1, mb: 2, alignItems: 'center' }}
              >
                <CalendarIcon sx={{ color: '#808080' }} />
                <Body2 sx={{ fontSize: '14px', fontWeight: '600' }}>
                  {item?.date}
                </Body2>
              </Box>
              <Box
                sx={{ display: 'flex', gap: 1, mb: 2, alignItems: 'center' }}
              >
                <ClockIcon sx={{ color: '#808080' }} />
                <Body2 sx={{ fontSize: '14px', fontWeight: '600' }}>
                  {item?.times[0]}
                </Body2>
              </Box>
            </Box>
            <Divider />
          </>
        ))}

        <Divider />
        {waitlistDetails?.services?.map((item) => (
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
                <Body2 sx={{ fontSize: '12px', color: '#808080' }}>with</Body2>
                <Body2
                  sx={{ fontSize: '14px', fontWeight: '500', color: '#101010' }}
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
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, py: 4 }}>
        <Button onClick={() => props.onClose()} variant='outlined'>
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 4 }}
          variant='contained'
        >
          Book
        </Button>
      </Box>
    </Box>
  );
};
