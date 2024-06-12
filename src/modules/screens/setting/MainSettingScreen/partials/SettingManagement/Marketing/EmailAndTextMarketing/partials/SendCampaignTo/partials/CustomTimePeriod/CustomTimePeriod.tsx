import React, { useState } from 'react';
import Menu from '@mui/material/Menu';
import dayjs from 'dayjs';

import { Body2, Button, FormControl } from '@flyksoft/design/components';
import { Box, Grid } from '@flyksoft/design/components/importer';
import ErrorTitle from '@flyksoft/modules/Components/ErrorTitle/ErrorTitle';
import StyledDatePicker from '@flyksoft/modules/Components/StyledDatePicker/StyledDatePicker';
const ITEM_HEIGHT = 48;

export const CustomTimePeriodMenu: React.FC<any> = (props) => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [error, setError] = useState(false);

  const handleApplyClick = () => {
    if (startDate === '' || endDate === '') {
      setError(true);
      return;
    }
    props.handleClick(startDate, endDate);
  };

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
                value={dayjs(startDate)}
                id='start date picker custome time period'
                onChange={(date) => {
                  setError(false);
                  if (date && dayjs(date).isValid()) {
                    setStartDate(dayjs(date).format('YYYY-MM-DD'));
                  }
                }}
              />
            </Box>
            <Box sx={{ marginLeft: '1rem' }}>
              <Body2 mb={1} fontWeight={500} fontSize={14}>
                End date
              </Body2>
              <StyledDatePicker
                value={dayjs(endDate)}
                id='end date picker custome time period'
                onChange={(date) => {
                  setError(false);
                  if (date && dayjs(date).isValid()) {
                    setEndDate(dayjs(date).format('YYYY-MM-DD'));
                  }
                }}
              />
            </Box>
          </Box>
          {error ? (
            <Box mb={2}>
              <ErrorTitle>please enter both start and end dates</ErrorTitle>
            </Box>
          ) : null}
          <Button
            sx={{ borderRadius: '10px !important', px: 4 }}
            variant='contained'
            onClick={() => handleApplyClick()}
          >
            Apply
          </Button>
        </Grid>
      </Menu>
    </FormControl>
  );
};
