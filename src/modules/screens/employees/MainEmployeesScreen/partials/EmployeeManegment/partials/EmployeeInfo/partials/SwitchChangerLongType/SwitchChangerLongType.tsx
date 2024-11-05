import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';
import React from 'react';

import { Body2, Box, FormControlLabel, Switch } from '@flyksoft/design';

interface ISwitchChangerLongTypeProps {
  onChange: (e) => void;
  label: string | React.ReactNode;
  checked: boolean;
  subTitle: string;
}

export const SwitchChangerLongType: React.FC<ISwitchChangerLongTypeProps> = (
  props
) => {
  const matches = useMediaQuery('(max-width:450px)');
  const theme = useTheme();
  return (
    <Box>
      <FormControlLabel
        sx={{
          textAlign: 'flex-start',
          '& .MuiTypography-root': {
            fontSize: matches ? '12px' : '16px',
            fontWeight: 500,
            [theme.breakpoints.down('sm')]: {
              marginLeft: 2,
            },
          },
          '& .MuiFormControlLabel-label': {
            ml: 0,
            '& .MuiTypography-root': {
              ml: { lg: 1, xs: 1 },
            },
          },
          [theme.breakpoints.down('sm')]: {
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
          },
        }}
        control={
          <Switch
            checked={props.checked}
            onChange={(e) => {
              props.onChange(e);
            }}
            sx={{
              width: 48,// Set the width of the switch component (overall width)
              paddingBottom: "20px",
              '& .MuiSwitch-thumb': {
                width: 14, // Set your desired width for the thumb
                height: 14,
                transform: 'translateY(1px)', // Set your desired height for the thumb
              },
              '& .MuiSwitch-track': {
                // Optional: Adjust track styles if needed
                borderRadius: 20,
                // height: 18,
              },
            }}
            size='small'
          />
        }
        label={props.label}
      />
      <Body2
        sx={{
          color: (theme) => theme.palette.text.secondary,
          fontSize: { lg: 16, xs: 12 },
          mt: { lg: 1, xs: 0 },
          marginLeft: "45px"
        }}
      >
        {props.subTitle}
      </Body2>
    </Box>
  );
};
