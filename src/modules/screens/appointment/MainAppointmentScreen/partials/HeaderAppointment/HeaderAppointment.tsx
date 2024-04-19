import React from 'react';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

import { Body1, Body2, Box, ButtonBase } from '@flyksoft/design';
import { ArrowLeft, ArrowRight, FilterSvg } from '@flyksoft/icons/svg';
const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => ({
  '& .MuiToggleButtonGroup-grouped': {
    margin: theme.spacing(0.5),

    border: 0,

    '&.Mui-disabled': {
      border: 0,
    },
    '&:not(:first-of-type)': {
      borderRadius: theme.shape.borderRadius,
    },
    '&:first-of-type': {
      borderRadius: theme.shape.borderRadius,
    },
  },
}));
export const HeaderAppointment = ({
  handleViewChange,
  handleTodayClick,
  handlePrevClick,
  handleNextClick,
  currentDate,
}) => {
  const [alignment, setAlignment] = React.useState('left');

  const handleAlignment = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string
  ) => {
    setAlignment(newAlignment);
  };
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        p: 3,
        py: 6,
        pl: 5,
        gap: 5,
      }}
    >
      <Box sx={{ display: 'flex', gap: 1 }}>
        <Body1 onClick={handleTodayClick} sx={{ cursor: 'pointer' }}>
          Today
        </Body1>
        <ButtonBase onClick={handlePrevClick}>
          <ArrowLeft />
        </ButtonBase>
        <ButtonBase onClick={handleNextClick}>
          <ArrowRight />
        </ButtonBase>
        <Body1>{currentDate}</Body1>
      </Box>

      <div>
        <Paper
          elevation={0}
          sx={{
            display: 'flex',
            border: (theme) => `1px solid ${theme.palette.divider}`,
            flexWrap: 'wrap',
            borderRadius: (theme) => theme.spacing(1.3),
            boxShadow: (theme) => theme.shadows[18],

            '& .Mui-selected': {
              backgroundColor: (theme) => theme.palette.grey[50] + '!important',
              borderRadius: (theme) => theme.spacing(1) + '!important',
            },
          }}
        >
          <StyledToggleButtonGroup
            size='small'
            value={alignment}
            exclusive
            onChange={handleAlignment}
            aria-label='text alignment'
          >
            <ToggleButton
              value='left'
              aria-label='left aligned'
              onClick={() => handleViewChange('timeGridDay')}
            >
              <Body2 sx={{ px: 3 }}>Day</Body2>
            </ToggleButton>
            <ToggleButton
              value='center'
              aria-label='centered'
              onClick={() => handleViewChange('timeGridWeek')}
            >
              <Body2 sx={{ px: 3 }}>Week</Body2>
            </ToggleButton>
            <ToggleButton
              value='right'
              aria-label='right aligned'
              onClick={() => handleViewChange('dayGridMonth')}
            >
              <Body2 sx={{ px: 3 }}>Month</Body2>
            </ToggleButton>
          </StyledToggleButtonGroup>
        </Paper>
      </div>

      <ButtonBase sx={{ gap: 2 }}>
        <FilterSvg
          sx={{
            '& path': {
              fill: (theme) => theme.palette.primary.darker,
            },
          }}
        />
        <Body1 sx={{ color: (theme) => theme.palette.primary.darker }}>
          Filter
        </Body1>
      </ButtonBase>
    </Box>
  );
};
