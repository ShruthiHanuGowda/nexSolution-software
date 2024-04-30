import { Avatar, Divider } from '@mui/material';
import { CalendarIcon, ClockIcon } from '@mui/x-date-pickers';
import { useGetWaitlistDetails } from 'apis/Waitlist/waitlistApi';
import { useAtomValue } from 'jotai';

import { Body2, Box, Button, H5 } from '@flyksoft/design/components';
import { MessageSvg } from '@flyksoft/icons/svg';
import { CallSvg } from '@flyksoft/icons/svg/common/CallSvg';

import { selectedWaitlistAtom } from '../WaitListDrawer';

type WaitListInfoProps = {
  onClose: () => void;
};

export const WaitListInfoDrawer = (props: WaitListInfoProps) => {
  const selectedWaitlist = useAtomValue(selectedWaitlistAtom);
  const { data: waitlistDetails } = useGetWaitlistDetails(selectedWaitlist);
  console.log('waitlistDetails', waitlistDetails);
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
        <H5 sx={{ p: 3 }}>Waitlist Entry</H5>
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
              {waitlistDetails?.customer?.email}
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
