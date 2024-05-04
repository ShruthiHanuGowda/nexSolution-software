import React from 'react';
import { styled } from '@mui/material';
import Menu from '@mui/material/Menu';
import { DatePicker } from '@mui/x-date-pickers';
import dayjs from 'dayjs';

import { Body2, FormControl, Grid } from '@flyksoft/design';
const ITEM_HEIGHT = 48;

interface IMenuGroupedProps {
  boxRef: any;
  handleClose: () => void;
}

export const DateMenu: React.FC<IMenuGroupedProps> = (props) => {
  return (
    <FormControl sx={{ m: 1, width: '100%' }}>
      <Menu
        id={'date menue sales report'}
        MenuListProps={{
          'aria-labelledby': 'long-button2',
        }}
        anchorEl={props.boxRef.current}
        open={true}
        onClose={props.handleClose}
        PaperProps={{
          style: {
            maxHeight: ITEM_HEIGHT * 4.5,
            width: 'auto',
          },
        }}
      >
        <Grid container direction='column'>
          <Grid item>
            <Body2 mb={2}>Start date</Body2>
            <StyledDatePicker
              value={dayjs(values.birthday)}
              id='birthday'
              onChange={(date) => {
                console.log('');
              }}
              onBlur={handleBlur}
            />
          </Grid>
          <Grid item>
            <Body2 mb={2}>End date</Body2>
            <StyledDatePicker
              id='birthday'
              onChange={(date) => {
                console.log('');
              }}
            />
          </Grid>
        </Grid>
      </Menu>
    </FormControl>
  );
};

const StyledDatePicker = styled(DatePicker)({
  '& .MuiInputBase-root input': {
    padding: '8px',
  },
  '& .MuiButtonBase-root': {
    padding: '4px',
  },
});
