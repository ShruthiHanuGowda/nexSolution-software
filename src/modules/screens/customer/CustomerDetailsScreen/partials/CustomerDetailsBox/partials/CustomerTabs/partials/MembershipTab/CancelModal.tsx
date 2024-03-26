import { useState } from 'react';
import {
  Button,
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

import { Body2, Subtitle3 } from '@flyksoft/design/components';
import { CloseSvg } from '@flyksoft/icons/svg';

interface AlertModalCenterProps {
  open: boolean;
  onClose: () => void;
  onSubmit?: () => void;
}

const AlertModalCenter = ({ open, onClose }: AlertModalCenterProps) => {
  const theme = useTheme();

  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const [value, setValue] = useState();

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue((event.target as HTMLInputElement).value);
  };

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
      <DialogContent>
        {/* <DialogContentText
          sx={{
            color: (theme) => theme.palette.text.secondary,
            fontWeight: 600,
          }}
        > */}
        <Subtitle3
          sx={{
            fontWeight: 600,
            color: (theme) => theme.palette.text.secondary,
            fontSize: { lg: 16, xs: 10 },
            mb: 3,
          }}
        >
          Please select the cancelation date.
        </Subtitle3>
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
              // value={timeLine?.date}
              onChange={(date) => {}}
              renderInput={(params) => <TextField {...params} />}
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
          onClick={() => onSubmit()}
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

export default AlertModalCenter;

const StyledDatePicker = styled(DatePicker)({
  width: '288px',
  '& .MuiInputBase-root input': {
    padding: '8px',
  },
  '& .MuiButtonBase-root': {
    padding: '4px',
  },
});
