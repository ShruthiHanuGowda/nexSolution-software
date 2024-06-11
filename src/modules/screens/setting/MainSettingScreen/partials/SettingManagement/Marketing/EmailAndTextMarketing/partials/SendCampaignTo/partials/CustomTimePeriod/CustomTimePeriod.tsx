import React from 'react';
import Menu from '@mui/material/Menu';
import dayjs from 'dayjs';

import { Body2, Button, FormControl } from '@flyksoft/design/components';
import { Box, Grid } from '@flyksoft/design/components/importer';
import StyledDatePicker from '@flyksoft/modules/Components/StyledDatePicker/StyledDatePicker';
const ITEM_HEIGHT = 48;

export const CustomTimePeriodMenu: React.FC<any> = (props) => {
  return (
    <FormControl sx={{ m: 1, width: '100%' }}>
      <Menu
        id={props.menuId}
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
        sx={{ '& .MuiList-root': { padding: '1rem' } }}
      >
        <Grid item>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: '1rem',
            }}
          >
            <Box>
              <Body2 mb={1} fontWeight={500} fontSize={14}>
                Start date
              </Body2>
              <StyledDatePicker
                value={dayjs(new Date())}
                id='start date picker'
                onChange={(date) => {
                  if (date && dayjs(date).isValid()) {
                    console.log(dayjs(date).format('YYYY-MM-DD'));
                  }
                }}
              />
            </Box>
            <Box sx={{ marginLeft: '1rem' }}>
              <Body2 mb={1} fontWeight={500} fontSize={14}>
                End date
              </Body2>
              <StyledDatePicker
                value={dayjs(new Date())}
                id='end date picker'
                onChange={(date) => {
                  if (date && dayjs(date).isValid()) {
                    console.log(dayjs(date).format('YYYY-MM-DD'));
                  }
                }}
              />
            </Box>
          </Box>
          <Button
            sx={{ borderRadius: '10px !important', px: 4 }}
            variant='contained'
            onClick={() => props.handleClick()}
          >
            Apply
          </Button>
        </Grid>
      </Menu>
    </FormControl>
  );
};
