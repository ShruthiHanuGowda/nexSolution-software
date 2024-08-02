import React from 'react';
import { useTranslation } from 'react-i18next';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';

import { FormControlLabel, Switch } from '@flyksoft/design';

interface ISwitchChangerProps {
  onChange: (e) => void;
  label: string | React.ReactNode;
  checked: boolean;
}

export const SwitchChanger: React.FC<ISwitchChangerProps> = (props) => {
  const matches = useMediaQuery('(max-width:450px)');
  const theme = useTheme();
  const { t } = useTranslation();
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
          onChange={(e) => {
            props.onChange(e);
          }}
          sx={{ mr: { lg: 3, xs: 0 }, ml: { xs: 0 } }}
          size='medium'
        />
      }
      label={t(String(props.label))}
    />
  );
};
