import { Avatar, Divider } from '@mui/material';
import { useGetWaitlistDetails } from 'apis/Waitlist/waitlistApi';
import { useAtomValue } from 'jotai';

import { Body2, Box, Button } from '@flyksoft/design/components';
import { MessageSvg, TrashSvg } from '@flyksoft/icons/svg';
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
        height: 650,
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
                {/* {waitlistDetails?.customer?.name} */}
              </Body2>
              {/* <Body2
                        sx={{
                          fontSize: '12px',
                          fontWeight: '500',
                          color: '#808080',
                        }}
                      >
                        New Customer
                      </Body2> */}
            </Box>
            <TrashSvg
              fill='#808080'
              // onClick={
              //   () => {
              //     setCustomer(null);
              //     setWaitlistFilter({
              //       ...waitlistFilter,
              //       customer: '',
              //     });
              //   }
              // }
            />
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
            {/* {waitlistDetails?.customer?.email} */}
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
            {/* {waitlistDetails?.customer?.phone} */}
          </Body2>
        </Box>
      </Box>
      <Divider />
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
