import React from 'react';
import { styled } from '@mui/material';
import Menu from '@mui/material/Menu';
import { DatePicker } from '@mui/x-date-pickers';

import { Body2, FormControl, Grid } from '@flyksoft/design';

interface IMenuGroupedProps {
  boxRef: any;
  handleClose: () => void | undefined;
  menueId: string;
}

export const DateMenu: React.FC<IMenuGroupedProps> = (props) => {
  return (
    <div>
      <FormControl sx={{ width: '100%', padding: 1 }}>
        <Menu
          id={props.menueId}
          MenuListProps={{
            'aria-labelledby': 'long-button2',
          }}
          anchorEl={props.boxRef.current}
          open={true}
          onClose={() => props.handleClose()}
        >
          <Grid p={1} container direction='column'>
            <Grid item>
              <Body2 mb={2}>Start date</Body2>
              <StyledDatePicker
                id='start date menue'
                onChange={(date) => {
                  console.log('');
                }}
              />
            </Grid>
            <Grid item>
              <Body2 mt={2} mb={2}>
                End date
              </Body2>
              <StyledDatePicker
                id='end date menue'
                onChange={(date) => {
                  console.log('');
                }}
              />
            </Grid>
          </Grid>
        </Menu>
      </FormControl>
    </div>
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
