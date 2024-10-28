import { AppContext } from '@flyksoft/app/App';
import { Body2, FormControlLabel, Radio } from '@flyksoft/design/components';
import { Body1 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { BASE_URL } from '@flyksoft/helpers/constants';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';
import { TextField } from '@mui/material';
import { useTheme } from '@mui/system';
import axios from 'axios';
import { useContext, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
// const ApiURL = constants.API_URL;

export const FormTemplateDetail = (props: any) => {
  const { createdVal, detail, setDetail, displayformDetails, formListId, setDisplayFormList, formDetails, setFormDetails }: any = useContext(AppContext);
  const theme = useTheme();
  // State to manage edit mode and form details
  const [isEditing, setIsEditing] = useState(false);
  const [isButtonVisible, setIsButtonVisible] = useState(true);
  const [localFormDetails, setLocalFormDetails] = useState(formDetails);

  // Fetch name and description from location state if available
  const location = useLocation();
  const locationState = location.state || {};
  // Update form details when location state is available
  useEffect(() => {
    if (locationState.name && locationState.description) {
      setFormDetails({
        name: locationState.name,
        description: locationState.description,
      });

      setLocalFormDetails({
        name: locationState.name,
        description: locationState.description,
      });
    }
  }, [locationState]);

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    // setFormDetails((prev) => ({ ...prev, [name]: value }));
    setLocalFormDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
    setIsButtonVisible(false);
    if (!isEditing) {
      setLocalFormDetails(formDetails); // Sync with current form details when entering edit mode
    }
  };

  // Fetch updated form list
  const fetchFormList = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/forms`);
      console.log('Updated form list:', res.data.results);
      setDisplayFormList(res.data.results); // Update the context state with the new list
    } catch (error) {
      console.error('Error fetching form list:', error);
    }
  };

  const categoryData = [
    { title: 'Name', key: 'name' },
    { title: 'Description', key: 'description' },
  ];

  const handleClickCancel = () => {
    // setFormVisible(false);
    // navigate(ROUTES.SETTING_FORM_TEMPLATE.main.href); // Navigate to the main form templates page
    setIsEditing(false);
    setIsButtonVisible(true);
  };

  const handleClick = async () => {
    // setFormVisible(false);
    // navigate(ROUTES.SETTING_FORM_TEMPLATE.main.href); // Navigate to the main form templates page
    setDetail(localFormDetails);

    try {
      const response = await axios.put(`${BASE_URL}/form`, {
        id: formListId ?? createdVal,
        name: localFormDetails.name,
        description: localFormDetails.description,
      });
      console.log('Saved successfully:', response.data);
      await fetchFormList(); // Update the form list after saving
      setFormDetails(localFormDetails);
      setIsEditing(false); // Exit edit mode after saving
      setIsButtonVisible(true);
    } catch (error) {
      console.error('Error saving details:', error);
    }
  };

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
        direction="column"
        mt={4}
      >
        <Grid container justifyContent="space-between" alignItems="center">
          <Body2 fontWeight={600} fontSize={20}>
            Details
          </Body2>
          {isButtonVisible && ( // Render the Edit button based on visibility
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
              variant="outlined"
              size="small"
              startIcon={<EditSvg />}
              onClick={handleEditToggle}
            >
              {isEditing ? 'Cancel' : 'Edit'}
            </Button>
          )}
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
                value={localFormDetails[data.key]}
                onChange={handleInputChange}
                fullWidth
                InputProps={{
                  readOnly: !isEditing, // Ensure it's not read-only when editing
                }}
                sx={{
                  width: "530px", // Set the width of the TextField
                  '& .MuiOutlinedInput-root': {
                    height: '50px', // Set the height of the outer TextField component
                  },
                }}
              />
            ) : (
              <Body2 fontSize={15} fontWeight={500}>
                {formDetails[data.key]}
              </Body2>
            )}
          </Grid>
        ))}
        {isEditing && ( // Only show Cancel and Save buttons when editing
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, py: 4, pr: 15 }}>
            <Button variant="outlined" onClick={handleClickCancel}>
              Cancel
            </Button>
            <Button
              sx={{ borderRadius: '10px !important', px: 4 }}
              variant="contained"
              onClick={handleClick}
            >
              Save
            </Button>
          </Box>
        )}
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
        direction="column"
        mt={4}
        mb={20}
      >
        <Grid item>
          <Body2 fontSize={16} fontWeight={500}>
            Who fills out this form?
          </Body2>
        </Grid>
        <Grid item>
          <Box sx={{ ml: 2, pt: 2.5 }}>
            <FormControlLabel
              value="Customers who book an appointment"
              control={<Radio />}
              label="Customers who book an appointment"
            />
            <Body2
              ml={4.2}
              sx={{ color: (theme) => theme.palette.text.secondary }}
            >
              A link will be included in reminders and other automated messages
            </Body2>
          </Box>
          <Box sx={{ ml: 2, pt: 2.5 }}>
            <FormControlLabel value="Employees" control={<Radio />} label="Employees" />
            <Body2 ml={4.2} sx={{ color: (theme) => theme.palette.text.secondary }}>
              For internal forms related to an appointment
            </Body2>
          </Box>
          <Box sx={{ ml: 2, pt: 2.5 }}>
            <FormControlLabel
              value="Anyone(external form)"
              control={<Radio />}
              label="Anyone(external form)"
            />
            <Body2
              ml={4.2}
              sx={{ color: (theme) => theme.palette.text.secondary }}
            >
              A link to this form can be shared publicly, for example on your website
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
              value="Every time they book an appointment"
              control={<Radio />}
              label="Every time they book an appointment"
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
              value="Only once for each customer"
              control={<Radio />}
              label="Only once for each customer"
            />
            <Body2
              ml={4.2}
              sx={{ color: (theme) => theme.palette.text.secondary }}
            >
              Once the form has been submitted, customers will not be asked again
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
            <FormControlLabel value="For all appointments" control={<Radio />} label="For all appointments" />
            <Body2 ml={4.2} sx={{ color: (theme) => theme.palette.text.secondary }}>
              Regardless of which services were booked
            </Body2>
          </Box>
          <Box sx={{ ml: 2, pt: 2.5 }}>
            <FormControlLabel
              value="Only for appointments with specific services"
              control={<Radio />}
              label="Only for appointments with specific services"
            />
            <Body2 ml={4.2} sx={{ color: (theme) => theme.palette.text.secondary }}>
              Select the services this form needs to be filled out for
            </Body2>
          </Box>
        </Grid>
        {/* <Grid item mt={5} ml={2} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button
            variant="outlined"
            size="small"
            sx={{ borderRadius: '10px !important', px: 3 }}
            startIcon={<AddSquare />}
          >
            Add Template
          </Button>
        </Grid> */}
      </Grid>
    </Grid>
  );
};
