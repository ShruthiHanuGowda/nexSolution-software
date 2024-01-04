import { FunctionComponent } from 'react';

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
} from '@flyksoft/design/components';

export const EmployeeEditDetails: FunctionComponent<{
  onCancel: () => void;
}> = (props) => {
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

          <ButtonBase sx={{ justifyContent: 'flex-start' }}>
            <Body1 sx={{ color: (theme) => theme.palette.primary.main }}>
              Additional options
            </Body1>
          </ButtonBase>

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
