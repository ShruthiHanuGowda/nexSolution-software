import { Body2, Box, Button, FormControlLabel, Switch } from '@flyksoft/design';
import { Grid } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { useTheme } from '@mui/system';
import { useState } from 'react';

const FormEmailChange = (props) => {
  const [email, setEmail] = useState('');
  const [emailAdd, setEmailAdd] = useState('');
  const theme = useTheme();

  const handleClick = async () => {
    const body =
    {

      "type": "email",
      "label": email || "Email",
      "placeholder": emailAdd || "Enter your email",

    }
    props.onChange(body)
  };

  return (
    <>
      <Grid container lg={10}>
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
          mb={20}
        >
          <Grid item my={2}>
            <Body2 fontSize={16} fontWeight={600}>
              Email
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
              placeholder='Email'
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
              placeholder='Enter your email address'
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
              label='Connect to customers email'
            />
            <Body2 ml={6} mt={2} fontSize={14} fontWeight={500} sx={{ color: '#808080' }}>
              Automatically update the customer profile with this email address.
            </Body2>
          </Grid>
          <Grid item>
            <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
              <Button variant='outlined' sx={{ borderRadius: '10px !important', px: 4 }} onClick={() => props.onCancel()}>Cancel</Button>
              <Button
                sx={{ borderRadius: '10px !important', px: 4 }}
                variant='contained'
                loading={props.loading}
                disabled={props.loading}
                onClick={handleClick}
              // onClick={() => { { dispatch(addItem('email')); props.onChange('Email') } }}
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
export default FormEmailChange;