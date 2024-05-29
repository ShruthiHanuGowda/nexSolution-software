import { Button, styled } from '@mui/material';
import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';
import { DatePicker } from '@mui/x-date-pickers';
import {
  useDeleteTimeblock,
  useGetTimeblockDetail,
} from 'apis/TimeBlock/timeBlockApi';
import { useAtom, useSetAtom } from 'jotai';

import { Body1, Box, Grid, Modal } from '@flyksoft/design/components';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { CloseSvg } from '@flyksoft/icons/svg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

import { timeBlockInfoDrawerAtom } from './TimeBlockInfoDrawer';

export const RepeatingTimeBlockDeleteModal = ({
  open,
  onClose,
  timeBlockId,
}) => {
  const setAlert = useSetAtom(alertAtom);
  const [timeBlockInfoDrawer, setTimeBlockInfoDrawer] = useAtom(
    timeBlockInfoDrawerAtom
  );
  const { data: timeblockDetails } = useGetTimeblockDetail(timeBlockInfoDrawer);
  const deleteTimeBlock = useDeleteTimeblock(
    timeBlockInfoDrawer,
    timeblockDetails?.repeating?.isActive
  );
  const handleRemove = (cancelRepeatingType: string) => {
    deleteTimeBlock.mutate(cancelRepeatingType, {
      onSuccess: () => {
        setAlert({
          open: true,
          message: 'TimeBlock successfully deleted!',
          severity: 'success',
        });
        setTimeBlockInfoDrawer('');
      },
    });
  };

  return (
    <Modal
      aria-labelledby='transition-modal-title'
      aria-describedby='transition-modal-description'
      open={open}
      onClose={() => {
        onClose();
      }}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          timeout: 500,
        },
      }}
    >
      <Fade in={open}>
        <Box
          sx={{
            position: 'absolute' as const,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 800,
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
            zIndex: '100',
            borderRadius: (theme: any) => theme.spacing(2.5),
            border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
          }}
        >
          <Grid
            sx={{ position: 'absolute', top: '1rem', right: '1rem' }}
            onClick={() => onClose()}
          >
            <CloseSvg
              style={{ width: '30px', height: '30px', cursor: 'pointer' }}
            />
          </Grid>
          <Typography
            mt={1}
            pb={2}
            id='transition-modal-title'
            variant='h6'
            component='h2'
            fontSize={20}
            fontWeight={600}
          >
            Delete Repeating Time Block
          </Typography>
          <Body1
            sx={{
              color: (theme) => theme.palette.text.secondary,
              fontWeight: 600,
              pb: 3,
            }}
          >
            Select which time blocks you want to delete
          </Body1>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 2,

              width: '322px',
            }}
          >
            <Grid
              item
              sx={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
                mt: 3,
              }}
            >
              <Button
                mr={2}
                sx={{ mr: 1, width: '155px' }}
                variant='outlined'
                onClick={() => handleRemove('only')}
              >
                This time block only
              </Button>
              <Button
                ml={2}
                sx={{ borderRadius: '10px !important', width: '155px' }}
                variant='contained'
                onClick={() => handleRemove('withFutures')}
              >
                All future time blocks
              </Button>
            </Grid>
          </Box>
        </Box>
      </Fade>
    </Modal>
  );
};

const StyledDatePicker = styled(DatePicker)({
  flexShrink: 0,
  width: '245px',
  '& .MuiInputBase-root input': {
    padding: '11px 14px',
  },
});
