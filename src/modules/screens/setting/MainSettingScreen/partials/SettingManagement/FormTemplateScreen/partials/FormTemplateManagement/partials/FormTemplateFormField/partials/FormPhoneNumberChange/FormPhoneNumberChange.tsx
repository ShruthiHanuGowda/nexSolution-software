import { useState, useEffect } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';
import { Body2, Box, Button, FormControlLabel, Switch } from '@flyksoft/design';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { useDispatch } from 'react-redux';
import { addItem } from 'reducers/index';
export const FormPhoneNumberChange = (props) => {
  const [email, setEmail] = useState('');
  const [emailAdd, setEmailAdd] = useState('');
  const theme = useTheme();
  const dispatch = useDispatch();

  return (
    <>
      <Grid container direction=' column' lg={10}>
        <Grid item>
          <Body2 fontSize={16} fontWeight={600}>
            Form Fields
          </Body2>
        </Grid>
        <Grid
          container
          p={3}
          sx={{
            borderRadius: (theme: any) => theme.spacing(2.5),
            border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
            backgroundColor: (theme: any) => theme.palette.background.paper,
            width: '550px',
            [theme.breakpoints.down('sm')]: {
              width: 'auto',
            },
          }}
          direction='column'
          mt={2}
          mb={20}
        >
          <Grid item my={2}>
            <Body2 fontSize={16} fontWeight={600}>
              Phone Number
            </Body2>
          </Grid>
          <Grid item my={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
                fontSize: 13,
              }}
              mb={1}
            >
              Field Lable
            </Body2>
            <InputText
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              size='small'
              placeholder='Phone Number'
            />
          </Grid>
          <Grid item my={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
                fontSize: 13,
              }}
              mb={1}
            >
              Placeholder Text
            </Body2>
            <InputText
              value={emailAdd}
              onChange={(e) => setEmailAdd(e.target.value)}
              size='small'
              placeholder='Enter your phone number'
            />
          </Grid>
          <Grid mt={2} item sx={{ display: 'flex', flexDirection: 'column' }}>
            <FormControlLabel
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
              }}
              control={<Switch size='medium' />}
              label='Require this field'
            />
            <FormControlLabel
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
                mt: 2,
              }}
              control={<Switch size='medium' />}
              label='Connect to customers phone number'
            />
            <Body2
              ml={6}
              mt={2}
              fontSize={14}
              fontWeight={500}
              sx={{ color: '#808080' }}
            >
              Automatically update the customer profile with this phone number.
            </Body2>
          </Grid>
          <Grid item>
            <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
              <Button variant='outlined' onClick={() => props.onChange()}>Cancel</Button>
              <Button
                sx={{ borderRadius: '10px !important', px: 4 }}
                variant='contained'
                onClick={() => { dispatch(addItem('phoneNumber')), props.onChange() }}
              >
                Save
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};
