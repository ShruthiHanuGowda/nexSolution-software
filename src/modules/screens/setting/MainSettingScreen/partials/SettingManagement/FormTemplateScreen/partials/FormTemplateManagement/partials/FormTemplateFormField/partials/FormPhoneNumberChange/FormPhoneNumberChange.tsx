import { Body2, Box, Button, FormControlLabel, Switch } from '@flyksoft/design';
import { Grid } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { useTheme } from '@mui/system';
import { useState } from 'react';

const FormPhoneNumberChange = ({ loading, onCancel, onChange }) => {
  const [email, setEmail] = useState('');
  const [emailAdd, setEmailAdd] = useState('');
  const [isRequiredAsk, setIsRequiredAsk] = useState(false);
  const [isRequired, setIsRequired] = useState(false);
  const theme = useTheme();

  const handleClick = async () => {
    const body =
    {

      "type": "phone",
      "askForPronouns": isRequiredAsk,
      "required": isRequired,
      "label": email || "Phone Number",
      "placeholder": emailAdd || "Enter your Phone Number",

    }
    onChange(body)
  };
  const handleChange = (event) => {
    setIsRequired(event.target.checked); // Update state based on switch position
  };


  const handleChangeAsk = (event) => {
    setIsRequiredAsk(event.target.checked); // Update state based on switch position
  };

  return (
    <>
      <Grid container direction='column' lg={10}>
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
              onChange={handleChange}

            />
            <FormControlLabel
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
                mt: 2,
              }}
              control={<Switch size='medium' onChange={handleChangeAsk} />}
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
              <Button
                variant='outlined'
                sx={{ borderRadius: '10px !important', px: 4 }}
                onClick={onCancel}>Cancel</Button>
              <Button
                sx={{ borderRadius: '10px !important', px: 4 }}
                variant='contained'
                onClick={handleClick}
                loading={loading}
                disabled={loading}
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
export default FormPhoneNumberChange;