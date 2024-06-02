import { styled } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers';

const StyledDatePicker = styled(DatePicker)({
  '& .MuiInputBase-root input': {
    padding: '8px',
  },
  '& .MuiButtonBase-root': {
    padding: '4px',
  },
});

export default StyledDatePicker;
