import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

interface AlertModalProps {
  body: string;
  title: string;
  submitText: string;
  cancelText: string;
  onSubmit: () => void;
  onCancel: () => void;
  isOpen: boolean;
  onClose: () => void;
}
export default function AlertModal(props: AlertModalProps) {
  const {
    title,
    body,
    submitText,
    cancelText,
    onSubmit,
    onCancel,
    isOpen,
    onClose,
  } = props;
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Dialog
      fullScreen={fullScreen}
      open={isOpen}
      onClose={onClose}
      aria-labelledby='responsive-dialog-title'

      sx={{
        '& .MuiPaper-root': {
          borderRadius: '30px', // Set the desired border radius here
        },
      }}
    >

      <DialogTitle id='responsive-dialog-title' textAlign={'center'} mt={'63px'} fontSize={'24px'} fontWeight={'600px'} mb={'32px'}>{title}</DialogTitle>
      <DialogContent >
        <DialogContentText
          textAlign={'center'}
          fontSize={'16px'}
          px={'114px'}
          mb={'36px'}
          sx={{
            color: (theme) => theme.palette.text.secondary,
            fontWeight: 600,
          }}
        >
          {body}
        </DialogContentText>
      </DialogContent>
      <DialogActions
        sx={{ display: 'flex', justifyContent: 'center', gap: '24px', mb: "40px" }}
      >
        <Button
          autoFocus
          onClick={onCancel}
          variant='outlined'
          color='secondary'
          sx={{ borderRadius: "10px", px: '40px' }}
        >
          {cancelText}
        </Button>
        <Button
          onClick={onSubmit}
          autoFocus
          variant='contained'
          color='primary'
          sx={{ borderRadius: "10px", px: '40px' }}
        >
          {submitText}
        </Button>
      </DialogActions>

    </Dialog>
  );
}
