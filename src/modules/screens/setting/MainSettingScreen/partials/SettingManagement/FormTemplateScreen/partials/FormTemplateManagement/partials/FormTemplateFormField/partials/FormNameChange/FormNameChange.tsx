import { AppContext } from '@flyksoft/app/App';
import {
  Body2,
  Box,
  Button,
  FormControlLabel,
  Switch,
} from '@flyksoft/design';
import { Grid } from '@flyksoft/design/components/importer';
import { BASE_URL } from '@flyksoft/helpers/constants';
import { useTheme } from '@mui/system';
import axios from 'axios';
import { useContext, useState } from 'react';

export const FormNameChange = (props) => {

  const [isRequiredAsk, setIsRequiredAsk] = useState(false);
  const [isRequired, setIsRequired] = useState(false);
  const { formListId }: any = useContext(AppContext)
  const theme = useTheme();

  const handleClick = async () => {
    const data =
    {
      "type": "text",
      "askForPronouns": isRequiredAsk,
      "required": isRequired,
      "label": "First/Last Name",
      "placeholder": "Enter your name",
    }

    try {
      const url = `${BASE_URL}/form/${formListId}/items`
      const response = await axios.patch(url, data); // Replace with your API endpoint
      console.log('ccc', response)
    } catch (error) {}

  };

  const handleChange = (event) => {
    setIsRequired(event.target.checked); // Update state based on switch position
  };


  const handleChangeAsk = (event) => {
    setIsRequiredAsk(event.target.checked); // Update state based on switch position
  };
  return (
    <>
      {/* <Grid container direction=' column' lg={10}> */}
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
              First/Last Name
            </Body2>
          </Grid>
          <Grid item my={2}>
            <Body2 fontSize={14} fontWeight={500} sx={{ color: '#808080' }}>
              Displays first and last name fields and pre-fills them with the
              customer’s information.
            </Body2>
          </Grid>
          <Grid mt={2} item sx={{ display: 'flex', flexDirection: 'column' }}>
            <FormControlLabel
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
              }}
              control={<Switch checked={isRequiredAsk} onChange={handleChangeAsk} size='medium' />}
              label='Ask for pronouns'
            />
            <FormControlLabel
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
                mt: 2,
              }}
              control={<Switch checked={isRequired} onChange={handleChange} size='medium' />}
              label='Require this field'
            />
          </Grid>
          <Grid item>
            <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
              <Button variant='outlined' sx={{ borderRadius: '10px !important' }}
                onClick={() => props.onChange()}>Cancel</Button>
              <Button
                sx={{ borderRadius: '10px !important', px: 4 }}
                variant='contained'
                onClick={handleClick}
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
