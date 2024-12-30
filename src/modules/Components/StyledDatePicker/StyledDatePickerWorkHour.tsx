import { styled } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers';

const StyledDatePicker = styled(DatePicker)({
  '& .MuiInputBase-root': {
    border: 'none',  // Remove any border on the input field
    '& input': {
      padding: '2px',  // Reduce the padding inside the input field
      border: 'none',  // Ensure no border inside the input itself
    },
  },
  '& .MuiButtonBase-root': {
    padding: '2px',  // Adjust the button padding
    border: 'none',  // Remove any border from the button
  },
  '&:hover': {
    // Ensure the component does not show a border when hovered
    '& .MuiInputBase-root': {
      border: 'none',
    },
    '& .MuiButtonBase-root': {
      border: 'none',
    },
  },
  width: '30%',  // Ensure it takes full width of its container
  maxWidth: '300px',  // Optionally limit the max width to avoid taking too much space
});

export default StyledDatePicker;
