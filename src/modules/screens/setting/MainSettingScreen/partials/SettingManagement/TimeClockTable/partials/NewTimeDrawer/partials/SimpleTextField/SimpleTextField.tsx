import { TextField } from '@mui/material';

export const SimpleTextField = (props: { value: any, onChange: (value: any) => void }) => {
  return (
    <TextField
      sx={{
        width: '30px',
        '& .MuiInputBase-root': {
          padding: '0 !important',
          border: 'none',
          width: '30px',
        },
        '& label': {
          display: 'none',
        },
        '& .MuiInputBase-root::before': {
          padding: 0,
        },
        '& .MuiInputBase-root:hover': {
          border: 'none',
        },
        '& .MuiInputBase-root:focus-within': {
          border: 'none',
        },
        '& input': {
          border: 'none',
          width: '30px',
          padding: '0 !important',
        },
      }} id="standard-basic" label="Standard" variant="standard" value={props.value}
      onChange={(e) => props.onChange(e.target.value)}
    />
  );
};