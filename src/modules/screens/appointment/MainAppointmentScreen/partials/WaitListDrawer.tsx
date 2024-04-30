import { useState } from 'react';
import { ClickAwayListener } from '@mui/material';
import { useCreateWaitlist, useGetWaitlists } from 'apis/Waitlist/waitlistApi';
import { atom, useAtomValue, useSetAtom } from 'jotai';

import { Body2, Box, Button, Divider, H5 } from '@flyksoft/design/components';
import { ArrowRight, CloseSvg } from '@flyksoft/icons/svg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

import NewEntryWaitlist from './WaitListDrawer/NewEntryWaitlist';

type WaitListDrawerProps = {
  onClose: () => void;
  timeInfo: any;
};
export const waitlistFilterAtom = atom({
  customer: '',
  note: '',
  soonAsPossible: false,
  services: [
    {
      service: '',
      employee: '',
      duration: 0,
      price: 0,
    },
  ],
  requestDates: [
    {
      date: '',
      times: [],
    },
  ],
});
export const selectedWaitlistAtom = atom();
export const WaitListDrawer = (props: WaitListDrawerProps) => {
  const [showFilters, setShowFilters] = useState(false);
  const waitlistFilter = useAtomValue(waitlistFilterAtom);
  const setAlert = useSetAtom(alertAtom);

  const setSelectedWaitlist = useSetAtom(selectedWaitlistAtom);

  const { data: waitlists } = useGetWaitlists();

  const createWaitlist = useCreateWaitlist();

  const handleBook = () => {
    createWaitlist.mutate(waitlistFilter, {
      onSuccess: () => {
        setShowFilters(false);
        setAlert({
          open: true,
          message: 'Waitlist successfully added',
          severity: 'success',
        });
      },
      onError: () => {
        setAlert({
          open: true,
          message: error.message,
          severity: 'error',
        });
      },
    });
  };
  return (
    <ClickAwayListener onClickAway={() => props.onClose()}>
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
          <Box sx={{ display: 'flex', p: 3, alignItems: 'center' }}>
            <CloseSvg
              sx={{ mr: 1, width: '24px', cursor: 'pointer' }}
              onClick={() => props.onClose()}
            />
            <H5>Waitlist</H5>
          </Box>
          <Divider />
          {/* {!showFilters && (
            <Box
              display='flex'
              sx={{ mt: 1, pl: 3, pt: 1 }}
              flexDirection='row'
              onClick={() => setShowFilters(true)}
            >
              <AddSquare style={{ cursor: 'pointer', width: '14px' }} />{' '}
              <Body2
                alignItems='center'
                justifyContent='center'
                display='flex'
                sx={{
                  ml: 1,
                  color: (theme: any) => theme.palette.primary.main,
                  cursor: 'pointer',
                }}
              >
                Add Filter
              </Body2>
            </Box>
          )} */}
          {!showFilters && (
            <Box
              sx={{
                p: 3,
                gap: 1,
                display: 'flex',
                flexDirection: 'column',
                cursor: 'pointer',
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Body2 sx={{ fontSize: '14px', fontWeight: 500, mb: 1 }}>
                  Entries ({waitlists?.results?.length})
                </Body2>
                <Body2
                  sx={{ fontSize: '14px', fontWeight: 500, mb: 1 }}
                  on
                  onClick={() => setShowFilters(true)}
                >
                  New Entry
                </Body2>
              </Box>
              {waitlists?.results?.map((waitlist) => {
                const date = new Date(waitlist?.createdAt);
                const formattedDate = date.toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'short',
                  day: 'numeric',
                });
                return (
                  <Box
                    sx={{
                      display: 'flex',
                      border: '1px #C0C0C0 solid',
                      borderRadius: '10px',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      p: 3,
                    }}
                    onClick={() => setSelectedWaitlist(waitlist.id)}
                  >
                    <Box>
                      <Body2 sx={{ fontSize: '14px', fontWeight: 600, mb: 1 }}>
                        {waitlist?.customer}
                      </Body2>
                      <Body2 sx={{ fontSize: '13px', fontWeight: 500, mb: 1 }}>
                        {formattedDate}
                      </Body2>
                      <Body2
                        sx={{
                          fontSize: '13px',
                          fontWeight: 500,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: '-webkit-box',
                          WebkitLineClamp: '2',
                          WebkitBoxOrient: 'vertical',
                        }}
                      >
                        {waitlist?.serviceCount} service with{' '}
                        {waitlist?.employees.join(', ')}
                      </Body2>
                    </Box>
                    <ArrowRight />
                  </Box>
                );
              })}
            </Box>
          )}
          {showFilters && <NewEntryWaitlist />}
        </Box>

        {showFilters && (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              gap: 2,
              py: 4,
              width: '100%',
              backgroundColor: 'white',
              position: 'sticky',
              bottom: 0,
            }}
          >
            <Button onClick={() => props.onClose()} variant='outlined'>
              Cancel
            </Button>
            <Button
              sx={{ borderRadius: '10px !important', px: 4 }}
              variant='contained'
              onClick={handleBook}
            >
              Book
            </Button>
          </Box>
        )}
      </Box>
    </ClickAwayListener>
  );
};
