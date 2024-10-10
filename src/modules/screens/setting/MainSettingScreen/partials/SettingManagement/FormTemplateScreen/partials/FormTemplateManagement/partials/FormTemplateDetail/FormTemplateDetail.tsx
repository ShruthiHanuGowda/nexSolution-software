import { AppContext } from '@flyksoft/app/App';
import { Body2, FormControlLabel, Radio } from '@flyksoft/design/components';
import { Body1 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';
import { TextField } from '@mui/material';
import { useTheme } from '@mui/system';
import axios from 'axios';
import constants from 'constants/constants';
import { useContext, useState } from 'react';
const ApiURL = constants.API_URL;

export const FormTemplateDetail = (props: any) => {
  const { displayformDetails, formListId }: any = useContext(AppContext);
  const theme = useTheme();

  console.log("displayformDetails", displayformDetails, formListId)

  // State to manage edit mode and form details
  const [isEditing, setIsEditing] = useState(false);
  const [formDetails, setFormDetails] = useState({
    name: displayformDetails.name,
    description: displayformDetails.description,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    console.log("name, value", name, value)
    setFormDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditToggle = async () => {
    if (isEditing) {
      // Save changes
      try {
        const response = await axios.put(`${ApiURL}/form`, {
          id: formListId,
          name: formDetails.name,
          description: formDetails.description,
        });
        console.log('Saved successfully:', response.data);
      } catch (error) {
        console.error('Error saving details:', error);
      }
    }
    setIsEditing(!isEditing);
  };

  const categoryData = [
    { title: 'Name', key: 'name' },
    { title: 'Description', key: 'description' },
  ];

  return (
    <Grid container lg={10} sx={{ width: '100%' }}>
      <Grid
        item
        p={2}
        lg={11}
        sx={{
          borderRadius: (theme) => theme.spacing(2.5),
          border: (theme) => `2px solid ${theme.palette.grey[200]}`,
          backgroundColor: (theme) => theme.palette.background.paper,
          width: '550px',
          [theme.breakpoints.down('sm')]: {
            width: 'auto',
          },
        }}
        direction='column'
        mt={4}
      >
        <Grid container justifyContent='space-between' alignItems='center'>
          <Body2 fontWeight={600} fontSize={20}>
            Details
          </Body2>
          <Button
            sx={{
              borderRadius: (theme) => theme.spacing(1.5),
              backgroundColor: (theme) => theme.palette.background.paper,
              border: (theme) => `1px solid ${theme.palette.grey[400]} !important`,
              color: 'black !important',
              p: 1,
              py: 1,
              pl: 2,
              pr: 2,
              fontSize: '16px !important',
            }}
            variant='outlined'
            size='small'
            startIcon={<EditSvg />}
            onClick={handleEditToggle}
          >
            {isEditing ? 'Save' : 'Edit'}
          </Button>
        </Grid>

        {categoryData.map((data) => (
          <Grid item mt={2.5} key={data.title}>
            <Body1
              sx={{ color: '#808080' }}
              fontWeight={600}
              fontSize={16}
              mb={0.5}
            >
              {data.title}
            </Body1>
            {isEditing ? (
              <TextField
                name={data.key} // Use lower case for name
                value={formDetails[data.key]}
                onChange={handleInputChange}
                fullWidth
                InputProps={{
                  readOnly: !isEditing, // Ensure it's not read-only when editing
                }}
              />
            ) : (
              <Body2 fontSize={15} fontWeight={500}>
                {formDetails[data.key]}
              </Body2>
            )}
          </Grid>
        ))}
      </Grid>

      <Grid
        container
        p={3}
        lg={11}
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
        mt={4}
        mb={20}
      >
        <Grid item>
          <Body2 fontSize={16} fontWeight={500}>
            Who fills out this form ?
          </Body2>
        </Grid>
        <Grid item>
          <Box sx={{ ml: 2, pt: 2.5 }}>
            <FormControlLabel
              value='Customers who book an appointment'
              control={<Radio />}
              label='Customers who book an appointment'
            />
            <Body2
              ml={4.2}
              sx={{ color: (theme) => theme.palette.text.secondary }}
            >
              A link will be included in reminders and other automated messages
            </Body2>
          </Box>
          <Box sx={{ ml: 2, pt: 2.5 }}>
            <FormControlLabel
              value='Employees'
              control={<Radio />}
              label='Employees'
            />
            <Body2
              ml={4.2}
              sx={{ color: (theme) => theme.palette.text.secondary }}
            >
              For internal forms related to an appointment
            </Body2>
          </Box>
          <Box sx={{ ml: 2, pt: 2.5 }}>
            <FormControlLabel
              value='Anyone(external form)'
              control={<Radio />}
              label='Anyone(external form)'
            />
            <Body2
              ml={4.2}
              sx={{ color: (theme) => theme.palette.text.secondary }}
            >
              A link to this form can be shared publicly, for example on your
              website
            </Body2>
          </Box>
        </Grid>
        <Grid item mt={5}>
          <Body2 fontSize={16} fontWeight={500}>
            Who often do customers need to fill it out?
          </Body2>
        </Grid>
        <Grid item>
          <Box sx={{ ml: 2, pt: 2.5 }}>
            <FormControlLabel
              value='Every time they book an appointment'
              control={<Radio />}
              label='Every time they book an appointment'
            />
            <Body2
              ml={4.2}
              sx={{ color: (theme) => theme.palette.text.secondary }}
            >
              Customers will be asked to submit the form every time they book
            </Body2>
          </Box>
          <Box sx={{ ml: 2, pt: 2.5 }}>
            <FormControlLabel
              value='Only once for each customer'
              control={<Radio />}
              label='Only once for each customer'
            />
            <Body2
              ml={4.2}
              sx={{ color: (theme) => theme.palette.text.secondary }}
            >
              Once the form has been submitted, customers will not be asked
              again
            </Body2>
          </Box>
        </Grid>
        <Grid item mt={5}>
          <Body2 fontSize={16} fontWeight={500}>
            Which appointments is it for?
          </Body2>
        </Grid>
        <Grid item>
          <Box sx={{ ml: 2, pt: 2.5 }}>
            <FormControlLabel
              value='For all appointments'
              control={<Radio />}
              label='For all appointments'
            />
            <Body2
              ml={4.2}
              sx={{ color: (theme) => theme.palette.text.secondary }}
            >
              Regardless of which services were booked
            </Body2>
          </Box>
          <Box sx={{ ml: 2, pt: 2.5 }}>
            <FormControlLabel
              value='Only for appointments with specific services'
              control={<Radio />}
              label='Only for appointments with specific services'
            />
            <Body2
              ml={4.2}
              sx={{ color: (theme) => theme.palette.text.secondary }}
            >
              Select the services this form needs to be filled out for
            </Body2>
          </Box>
        </Grid>
        <Grid item mt={5} ml={6}>
          <Grid item mb={2}>
            <Body2 fontSize={14} fontWeight={500}>
              All services in categories
            </Body2>
          </Grid>
          <Grid item mb={2}>
            <Box display='flex' sx={{ mt: 1, alignItems: 'center' }} flexDirection='row'>
              <AddSquare
                style={{ cursor: 'pointer', width: '14px', height: '14px' }}
                onClick={() => console.log('hi')}
              />{' '}
              <Body2
                alignItems='center'
                justifyContent='center'
                display='flex'
                sx={{
                  ml: 1,
                  color: (theme: any) => theme.palette.primary.main,
                  cursor: 'pointer',
                }}
                onClick={() => console.log('hello')}
              >
                Add a Category
              </Body2>
            </Box>
          </Grid>
          <Grid item mb={2}>
            <Body2 fontSize={14} fontWeight={500}>
              Services
            </Body2>
          </Grid>
          <Grid item>
            <Box display='flex' sx={{ mt: 1, alignItems: 'center' }} flexDirection='row'>
              <AddSquare
                style={{ cursor: 'pointer', width: '14px', height: '14px' }}
                onClick={() => console.log('hi')}
              />{' '}
              <Body2
                alignItems='center'
                justifyContent='center'
                display='flex'
                sx={{
                  ml: 1,
                  color: (theme: any) => theme.palette.primary.main,
                  cursor: 'pointer',
                }}
                onClick={() => console.log('hello')}
              >
                Add a Service
              </Body2>
            </Box>
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  );
};
