import { useState } from 'react';
import { Button } from '@mui/material';
import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';
import { useApplyInvoiceNote } from 'apis/Invoice/invoiceApi';

import { Box, Grid, InputText, Modal } from '@flyksoft/design/components';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { CloseSvg } from '@flyksoft/icons/svg';

export const AddSaleNotesModal = ({ open, onClose, invoiceId, note }) => {
  const [noteValue, setNoteValue] = useState(note);
  const updateInvoiceNote = useApplyInvoiceNote(invoiceId);
  const handleApply = () => {
    updateInvoiceNote.mutate(noteValue);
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
            width: 636,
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
            fontSize={28}
            fontWeight={600}
          >
            Add Sale Notes
          </Typography>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 1,
              pb: 3,
              width: '459px',
            }}
          >
            <Typography
              fontSize={14}
              fontWeight={600}
              sx={{
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              Sale notes
            </Typography>
            <InputText
              sx={{ height: '52px' }}
              placeholder='Enter sale notes'
              value={noteValue}
              onChange={(e) => setNoteValue(e.target.value)}
            />
          </Box>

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
                onClick={() => onClose()}
              >
                Cancel
              </Button>
              <Button
                ml={2}
                sx={{ borderRadius: '10px !important', width: '155px' }}
                variant='contained'
                onClick={() => {
                  handleApply();
                  onClose();
                }}
              >
                Apply
              </Button>
            </Grid>
          </Box>
        </Box>
      </Fade>
    </Modal>
  );
};
