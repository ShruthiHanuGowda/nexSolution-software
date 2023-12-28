import React, { useEffect } from 'react';
import { MuiTelInput } from 'mui-tel-input';
import { useRecoilState } from 'recoil';

import {
  Body2,
  Box,
  Button,
  FormControlLabel,
  InputText,
  MenuItem,
  Select,
  Switch,
} from '@flyksoft/design';
import { headerTitleAtom } from '@flyksoft/system/store/atoms/global/headerTitle.atom';

export const AddCustomerFormBox = () => {
  const [, setHeaderTitle] = useRecoilState(headerTitleAtom);
  useEffect(() => {
    setHeaderTitle({
      title: 'Customer',
      subTitle: 'add customer',
      describe: '',
    });
  }, []);

  const [value, setValue] = React.useState('');

  const handleChange = (newValue: React.SetStateAction<string>) => {
    setValue(newValue);
  };
  return (
    <Box
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        boxShadow: (theme) => theme.shadows[11],
        backgroundColor: (theme) => theme.palette.grey[100],
        border: (theme) => `1.5px solid ${theme.palette.grey[300]}`,
        py: { lg: 3.5, xs: 2 },
        px: { lg: 5, xs: 2 },
        my: 3,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Body2
        sx={{ fontWeight: 400, color: (theme) => theme.palette.text.secondary }}
      >
        Personal
      </Body2>
      <Box
        sx={{
          display: 'grid',
          gap: { lg: 1, xs: 2 },
          width: { lg: '50%', xs: '100%' },
          pt: { lg: 2, xs: 1 },
        }}
      >
        <InputText lableStart label='First Name' size='small' />
        <InputText lableStart label='Last Name' size='small' />
        <Body2 sx={{ color: (theme) => theme.palette.text.primary }}>
          Date Of Birth
        </Body2>
        <Box sx={{ display: 'flex', gap: { lg: 2, xs: 1.3 } }}>
          <Box sx={{ flex: 1 }}>
            <Select defaultValue='Day' fullWidth>
              {[
                { value: 'Day', lable: 'Day' },
                { value: 'Day', lable: 'Day' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Box>
          <Box sx={{ flex: 1 }}>
            <Select defaultValue='Month' fullWidth>
              {[
                { value: 'Month', lable: 'Month' },
                { value: 'Month', lable: 'Month' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Box>
          <Box sx={{ flex: 1 }}>
            <Select defaultValue='Year' fullWidth>
              {[
                { value: 'Year', lable: 'Year' },
                { value: 'Year', lable: 'Year' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Box>
        </Box>
        <InputText type='email' label='Email' size='small' />
        <MuiTelInput
          defaultCountry='AE'
          sx={{
            '& .MuiButtonBase-root': {
              border: 'none',
              backgroundColor: 'inherit',
              borderRadius: 0,
              '&:hover': {
                backgroundColor: 'transparent',
              },
            },
          }}
          size='small'
          label='phone Number'
          value={value}
          onChange={handleChange}
        />
        <Box
          sx={{
            '& label': {
              color: (theme) => theme.palette.text.primary,
            },
          }}
        >
          <Select label='Gender' fullWidth>
            {[
              { value: 'Gender', lable: 'Gender' },
              { value: 'Gender', lable: 'Gender' },
            ].map((i) => (
              <MenuItem value={i.value}>{i.lable}</MenuItem>
            ))}
          </Select>
        </Box>

        <Body2
          sx={{
            fontWeight: 400,
            color: (theme) => theme.palette.text.secondary,
            pt: 2,
          }}
        >
          address
        </Body2>
        <Box
          sx={{
            '& label': {
              color: (theme) => theme.palette.text.primary,
            },
          }}
        >
          <Select label='Country' fullWidth>
            {[
              { value: 'Country', lable: 'Country' },
              { value: 'Country', lable: 'Country' },
            ].map((i) => (
              <MenuItem value={i.value}>{i.lable}</MenuItem>
            ))}
          </Select>
        </Box>
        <InputText label='address' size='small' />
        <Body2
          sx={{
            fontWeight: 400,
            color: (theme) => theme.palette.text.secondary,
            pt: 1,
          }}
        >
          Appointment Notifications
        </Body2>
        <Body2
          sx={{
            fontWeight: 500,
            color: (theme) => theme.palette.text.primary,
            pt: 2,
          }}
        >
          Appointment Reminders by
        </Body2>
        <Box sx={{ display: 'grid' }}>
          <FormControlLabel
            sx={{
              '& .MuiTypography-root': {
                fontSize: '14px',
                fontWeight: 600,
              },
            }}
            control={<Switch size='medium' />}
            label='Email'
          />
          <FormControlLabel
            sx={{
              '& .MuiTypography-root': {
                fontSize: '14px',
                fontWeight: 600,
              },
            }}
            control={<Switch checked={true} size='medium' />}
            label='SMS'
          />
          <FormControlLabel
            sx={{
              '& .MuiTypography-root': {
                fontSize: '14px',
                fontWeight: 600,
              },
            }}
            control={<Switch checked={true} size='medium' />}
            label='whatsApp'
          />
        </Box>

        <Body2
          sx={{
            fontWeight: 400,
            color: (theme) => theme.palette.text.secondary,
            pt: 1,
          }}
        >
          Online Booking
        </Body2>
        <Body2
          sx={{
            fontWeight: 500,
            color: (theme) => theme.palette.text.primary,
            pt: 2,
          }}
        >
          Online Booking
        </Body2>
        <Box sx={{ display: 'grid' }}>
          <FormControlLabel
            sx={{
              '& .MuiTypography-root': {
                fontSize: '14px',
                fontWeight: 600,
              },
            }}
            control={<Switch size='medium' />}
            label='Allow'
          />
        </Box>
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
        <Button variant='outlined'>Cancel</Button>
        <Button
          disabled
          sx={{ borderRadius: '10px !important', px: 3 }}
          variant='contained'
        >
          Create
        </Button>
      </Box>
    </Box>
  );
};
