import {
  Body1,
  Body2,
  Box,
  Button,
  ButtonBase,
  FormControlLabel,
  InputText,
  MenuItem,
  Select,
  Subtitle2,
  Switch,
} from '@flyksoft/design';

export const AddEmployee = () => {
  return (
    <Box
      sx={{
        backgroundColor: (theme) => theme.palette.background.default,
        borderRadius: (theme) => theme.spacing(3),
        border: (theme) => `1px solid ${theme.palette.grey[300]}`,
        boxShadow: (theme) => theme.shadows[17],

        mx: { lg: 10, xs: 2 },
        my: { lg: 4.5, xs: 2 },
        py: { lg: 4, xs: 2 },
        px: { lg: 7, xs: 3 },
      }}
    >
      <Subtitle2>New Employee</Subtitle2>
      <Box
        sx={{
          pt: 3,
          display: 'grid',
          gap: 3,
        }}
      >
        <InputText size='small' label='First name' />
        <InputText size='small' label='Last name' />
        <InputText size='small' label='email' />
        <InputText size='small' label='Phone number' />
        <InputText size='small' label='User type' />
        <InputText size='small' label='Time clock pin' />
        <FormControlLabel
          sx={{
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch defaultChecked={true} sx={{ mr: 2 }} size='medium' />
          }
          label='Is service provider'
        />

        <FormControlLabel
          sx={{
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch defaultChecked={true} sx={{ mr: 2 }} size='medium' />
          }
          label='Enable in online booking'
        />
        <ButtonBase sx={{ justifyContent: 'start' }}>
          <Body1 sx={{ color: (theme) => theme.palette.primary.main }}>
            Additional options
          </Body1>
        </ButtonBase>
        <FormControlLabel
          sx={{
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch defaultChecked={true} sx={{ mr: 2 }} size='medium' />
          }
          label='Require a credit card in online booking'
        />
        <Body2
          sx={{
            color: (theme) => theme.palette.text.secondary,
            fontWeight: 500,
          }}
        >
          Turn off this setting if you don’t want to collect credit cards for
          services booked with this employee online.
        </Body2>

        <Select label='Gender' placeholder='Gender' fullWidth>
          {[
            { value: 'Gender', lable: 'Gender' },
            { value: 'Gender', lable: 'Gender' },
          ].map((i) => (
            <MenuItem value={i.value}>{i.lable}</MenuItem>
          ))}
        </Select>
        <Box
          sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, pt: 2.5 }}
        >
          <Button variant='outlined'>Cancel</Button>
          <Button
            sx={{ borderRadius: '10px !important', px: 3 }}
            variant='contained'
          >
            Create
          </Button>
        </Box>
      </Box>
    </Box>
  );
};
