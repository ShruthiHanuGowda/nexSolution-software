import React from 'react';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Switch } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components';

interface ISwitchWithSubtitle {
  checked: boolean;
  onChange: () => void;
  label: string;
  subtitle: string;
}

export const SwitchWithSubtitle: React.FC<ISwitchWithSubtitle> = (props) => {
  return (
    <>
      <FormControlLabel
        sx={{
          marginTop: ' .5rem',
          '& .MuiTypography-root': {
            fontSize: '14px',
            fontWeight: 500,
          },
        }}
        control={
          <Switch
            defaultChecked={true}
            sx={{ mr: 2 }}
            size='medium'
            checked={props.checked}
            onChange={props.onChange}
          />
        }
        label={props.label}
      />
      <Body2 fontSize={12} ml={8} fontWeight={500} sx={{ color: '#808080' }}>
        {props.subtitle}
      </Body2>
    </>
  )
} 