import { useTranslation } from 'react-i18next';
import { useCreateWaitlist } from 'apis/Waitlist/waitlistApi';
import { useAtomValue, useSetAtom } from 'jotai';

import { Box, Button, Divider, H5 } from '@flyksoft/design/components';
import { ArrowLeft } from '@flyksoft/icons/svg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

import {
  newEntryModalAtom,
  waitlistFilterAtom,
} from './partials/WaitListDrawer';
import NewEntryWaitlist from './partials/WaitListDrawer/NewEntryWaitlist';
import { waitlistDrawerModalAtom } from './MainAppointmentScreen';

export const NewWaitListEntryDrawer = () => {
  const setShowNewEntryModal = useSetAtom(newEntryModalAtom);
  const setWaitListModal = useSetAtom(waitlistDrawerModalAtom);
  const waitlistFilter = useAtomValue(waitlistFilterAtom);
  const setAlert = useSetAtom(alertAtom);
  const { t } = useTranslation();

  const createWaitlist = useCreateWaitlist();

  const handleBook = () => {
    createWaitlist.mutate(waitlistFilter, {
      onSuccess: () => {
        setAlert({
          open: true,
          message: 'Waitlist successfully added',
          severity: 'success',
        });
        setShowNewEntryModal(false);
        setWaitListModal(true);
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
          <ArrowLeft
            sx={{ mr: 1, width: '24px', cursor: 'pointer' }}
            onClick={() => {
              setShowNewEntryModal(false);
              setWaitListModal(true);
            }}
          />
          <H5>{t('New Waitlist Entry')}</H5>
        </Box>
        <Divider />

        <NewEntryWaitlist />
      </Box>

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
        <Button
          onClick={() => {
            setShowNewEntryModal(false);
            setWaitListModal(true);
          }}
          variant='outlined'
        >
          {t('Cancel')}
        </Button>
        <Button sx={{ px: 4 }} variant='contained' onClick={handleBook}>
          {t('Book')}
        </Button>
      </Box>
    </Box>
  );
};
