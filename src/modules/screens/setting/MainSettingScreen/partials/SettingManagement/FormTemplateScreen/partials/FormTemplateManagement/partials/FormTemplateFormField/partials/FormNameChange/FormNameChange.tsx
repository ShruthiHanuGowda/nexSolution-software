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
  console.log("props of form name", props)
  const [isRequiredAsk, setIsRequiredAsk] = useState(false);
  const [isRequired, setIsRequired] = useState(false);
  const { formListId }: any = useContext(AppContext)
  const theme = useTheme();

  console.log("isRequiredAsk", isRequiredAsk, isRequired)

  const handleClick = async () => {
    // Dispatch the action to add item
    // dispatch(addItem('name'));

    // Prepare the data for the PUT request
    const data =
    {
      "type": "Name",
      "askForPronouns": isRequiredAsk,
      "required": isRequired,
      "label": "First/Last Name",
      "placeholder": "Enter your name",
      "connectToCustomer": true,
      "options": [
        "string"
      ],
      "text": "string",
      "showAppointmentDetail": true
    }
    // Add any other necessary fields here


    try {
      const url = `${BASE_URL}/form/${formListId}/items`
      console.log("url", url)
      const response = await axios.patch(`${BASE_URL}/form/${formListId}/items`, data); // Replace with your API endpoint
      console.log('Response:', response.data);
      // // Optionally, you could also call props.onChange() here to update the parent
      // props.onChange('First/Last Name');
    } catch (error) {
      console.error('Error updating data:', error);
      // Handle error appropriately (e.g., show an error message to the user)
    }

    // try {
    //   const response = await axios.put(`${ApiURL}/form`, {
    //     id: formListId,
    //     name: formDetails.name,
    //     description: formDetails.description,
    //   });
    //   console.log('Saved successfully:', response.data);

    //   // Update form list after saving
    //   await fetchFormList(); // Re-fetch or update form list state
    // } catch (error) {
    //   console.error('Error saving details:', error);
    // }
  };

  const handleChange = (event) => {
    setIsRequired(event.target.checked); // Update state based on switch position
    console.log("isRequired", isRequired)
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
              <Button variant='outlined' onClick={() => props.onChange()}>Cancel</Button>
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
