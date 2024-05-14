import React from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';

import { FormControlLabel, Switch } from '@flyksoft/design';

interface ISwitchChangerProps {
  onChange: () => void;
  label: string | React.ReactNode;
  checked: boolean;
}

export const SwitchChanger: React.FC<ISwitchChangerProps> = (props) => {
  const matches = useMediaQuery('(max-width:450px)');
  const theme = useTheme();
  return (
    <FormControlLabel
      sx={{
        '& .MuiTypography-root': {
          fontSize: matches ? '12px' : '16px',
          fontWeight: 500,
          textAlign: 'right',
          [theme.breakpoints.down('sm')]: {
            marginLeft: 2,
          },
        },
        [theme.breakpoints.down('sm')]: {
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
        },
      }}
      control={
        <Switch
          checked={props.checked}
          onChange={() => {
            props.onChange();
          }}
          sx={{ mr: { lg: 3, xs: 0 }, ml: { xs: 0 } }}
          size='medium'
        />
      }
      label={props.label}
    />
  );
};
