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
    >
      <DialogTitle id='responsive-dialog-title'>{title}</DialogTitle>
      <DialogContent>
        <DialogContentText
          sx={{
            color: (theme) => theme.palette.text.secondary,
            fontWeight: 600,
          }}
        >
          {body}
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button
          autoFocus
          onClick={onCancel}
          variant='outlined'
          color='secondary'
        >
          {cancelText}
        </Button>
        <Button
          onClick={onSubmit}
          autoFocus
          variant='contained'
          color='primary'
        >
          {submitText}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
