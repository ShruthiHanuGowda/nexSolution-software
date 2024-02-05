import { useState, FunctionComponent } from 'react';

import {
  Body1,
  Box,
  Button,
  ButtonBase,
  FormControlLabel,
  InputText,
  MenuItem,
  Select,
  Subtitle1,
  Switch,
  Body2,
} from '@flyksoft/design/components';

export const EmployeeEditDetails: FunctionComponent<{
  onCancel: () => void;
}> = (props) => {
  const [additionalOption, setAdditionalOption] = useState<boolean>(false);

  return (
    <>
      <Box
        sx={{
          backgroundColor: (theme) => theme.palette.background.paper,
          borderRadius: (theme) => theme.spacing(3),
          border: (theme) => `1px solid ${theme.palette.grey[300]}`,
          boxShadow: (theme) => theme.shadows[17],
          p: 4,
          flex: 1,
        }}
      >
        <Subtitle1>Details</Subtitle1>

        <Box sx={{ display: 'grid', gap: 2, pt: 5 }}>
          <InputText label='First name' type='text' size='small' />
          <InputText label='Last name' type='text' size='small' />
          <InputText label='Email' type='email' size='small' />
          <InputText label='Phone number' size='small' />
          <Select label='User type' fullWidth>
            {[
              { value: 'User type', lable: 'User type' },
              { value: 'User type', lable: 'User type' },
              { value: 'User type', lable: 'User type' },
            ].map((i) => (
              <MenuItem value={i.value}>{i.lable}</MenuItem>
            ))}
          </Select>
          <InputText label='Time clock pin' size='small' />
          <FormControlLabel
            sx={{
              alignItems: 'center',
              '& .MuiTypography-root': {
                fontSize: '16px',
                fontWeight: 500,
              },
            }}
            control={<Switch checked={true} sx={{ mr: 2 }} size='medium' />}
            label='Is service provider'
          />
          <FormControlLabel
            sx={{
              alignItems: 'center',
              '& .MuiTypography-root': {
                fontSize: '16px',
                fontWeight: 500,
              },
            }}
            control={<Switch checked={true} sx={{ mr: 2 }} size='medium' />}
            label='Enable in online booking'
          />

          {!additionalOption && (
            <ButtonBase
              sx={{ justifyContent: 'flex-start' }}
              onClick={() => setAdditionalOption(true)}
            >
              <Body1 sx={{ color: (theme) => theme.palette.primary.main }}>
                Additional options
              </Body1>
            </ButtonBase>
          )}
          {additionalOption && (
            <>
              <FormControlLabel
                sx={{
                  alignItems: 'center',
                  '& .MuiTypography-root': {
                    fontSize: '16px',
                    fontWeight: 500,
                  },
                }}
                control={<Switch checked={true} sx={{ mr: 2 }} size='medium' />}
                label='Require a credit card in online booking'
              />
              <Body2 fontSize={14} fontWeight={500} sx={{ color: '#808080' }}>
                Turn off this setting if you don’t want to collect credit cards
                for services booked with this employee online.
              </Body2>
              <Select label='Gender' fullWidth>
                {[
                  { value: 'Female', lable: 'Female' },
                  { value: 'Male', lable: 'Male' },
                  { value: 'Non-binary', lable: 'Non-binary' },
                ].map((i) => (
                  <MenuItem value={i.value}>{i.lable}</MenuItem>
                ))}
              </Select>
            </>
          )}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: 2,
              pt: 3,
            }}
          >
            <Button onClick={props.onCancel} variant='outlined'>
              Cancel
            </Button>
            <Button
              sx={{ borderRadius: '10px !important', px: 4 }}
              variant='contained'
            >
              Save
            </Button>
          </Box>
        </Box>
      </Box>
    </>
  );
};
