import {
  ButtonBase,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  Grid,
  Radio,
  RadioGroup,
  styled,
  TextField,
  useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { DatePicker } from '@mui/x-date-pickers';
import { useCancelMembership } from 'apis/Customer/customerApi';
import dayjs from 'dayjs';
import { useState } from 'react';

import { Body1, Body2, Button } from '@flyksoft/design/components';
import { CloseSvg } from '@flyksoft/icons/svg';
import { useSetAtom } from 'jotai';
import { globalErrorAtom, globalSuccessAtom } from 'store/jotai/globalAtom';

interface CancelModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit?: () => void;
  currentMembership: string;
  customerId: string;
}

const CancelModal = ({
  open,
  onClose,
  onSubmit,
  currentMembership,
  customerId,
}: CancelModalProps) => {
  const theme = useTheme();

  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const [value, setValue] = useState('Immediately');
  const today = new Date();
  const parseDate = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
  const [date, setDate] = useState<string>(parseDate);
  const [loading, setLoading] = useState<boolean>(false);
  const setError = useSetAtom(globalErrorAtom);
  const setSuccess = useSetAtom(globalSuccessAtom);
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue((event.target as HTMLInputElement).value);

    if (
      (event.target as HTMLInputElement).value === 'Immediately' ||
      (event.target as HTMLInputElement).value === 'End of current period'
    ) {
      setDate(parseDate);
    } else {
      setDate(dayjs(date).toISOString());
    }
  };

  const cancelMembership = useCancelMembership(customerId);
  return (
    <Dialog
      fullScreen={fullScreen}
      open={open}
      onClose={onClose}
      aria-labelledby='responsive-dialog-title'
      sx={{
        '& .MuiTypography-h6': {
          fontSize: '28px',
          fontWeight: 'bold',
        },
        '& .MuiPaper-root': {
          width: '600px',
          alignItems: 'center',
        },
        '& .MuiDialogContent-root': {
          width: '342px',
        },
      }}
    >
      <ButtonBase
        sx={{ position: 'absolute', top: '20px', right: '40px' }}
        onClick={() => {
          onClose();
        }}
      >
        <CloseSvg />
      </ButtonBase>
      <DialogTitle id='responsive-dialog-title' sx={{ pt: 7 }}>
        Cancel membership
      </DialogTitle>
      <DialogContent sx={{ px: 2 }}>
        <Body1
          sx={{
            fontWeight: 600,
            color: (theme) => theme.palette.text.secondary,
            fontSize: { lg: 16, xs: 10 },
            mb: 3,
            textAlign: 'center',
          }}
        >
          Please select the cancellation date.
        </Body1>
        <FormControl sx={{ pt: 3 }}>
          <RadioGroup
            aria-labelledby='demo-radio-buttons-group-label'
            defaultValue='female'
            name='radio-buttons-group'
            value={value}
            onChange={handleChange}
          >
            <FormControlLabel
              value='Immediately'
              control={<Radio />}
              label='Immediately'
            />
            <FormControlLabel
              value='End of current period'
              control={<Radio />}
              label='End of current period'
            />
            <FormControlLabel
              value='On a custom date'
              control={<Radio />}
              label='On a custom date'
            />
          </RadioGroup>
        </FormControl>
        {value === 'On a custom date' && (
          <Grid item lg={3.5} mr={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
                mt: 2,
              }}
              mb={1}
            >
              Select Date
            </Body2>
            <StyledDatePicker
              onChange={(date: any) => {
                setDate(date.toISOString());
              }}
              slots={{
                textField: params => <TextField {...params} />
              }}
            />

          </Grid>
        )}
      </DialogContent>
      <DialogActions sx={{ pb: 5 }}>
        <Button
          sx={{ width: '207px', borderRadius: '30px' }}
          autoFocus
          onClick={() => {
            onClose();
          }}
          variant='outlined'
          color='secondary'
        >
          Cancel
        </Button>
        <Button
          loading={loading}
          onClick={() => {

            setLoading(true);
            cancelMembership.mutate({
              date: { date: date.slice(0, 10) },
              membershipId: currentMembership,
            }, {
              onSuccess() {
                setLoading(false);
                setSuccess("Successfully cancelled");
                onSubmit?.();
                setDate(parseDate);
                setValue('Immediately');
              },
              onError(e: any) {
                setLoading(false);
                setError(e.message);
              }
            });

          }}
          autoFocus
          variant='contained'
          color='primary'
        >
          Cancel Membership
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CancelModal;

const StyledDatePicker = styled(DatePicker)({
  width: '288px',
  '& .MuiInputBase-root input': {
    padding: '8px',
  },
  '& .MuiButtonBase-root': {
    padding: '4px',
  },
});
