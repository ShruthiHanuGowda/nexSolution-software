import { AppContext } from '@flyksoft/app/App';
import { Body2, InputText } from '@flyksoft/design/components';
import { Grid } from '@flyksoft/design/components/importer';
import { BASE_URL } from '@flyksoft/helpers/constants';
import { ROUTES } from '@flyksoft/routes/router';
import { Button } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import { Box, useTheme } from '@mui/system';
import axios from 'axios';
import { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FormTemplateSideBar } from '../FormTemplateSideBar/FormTemplateSideBar';

export const AddFormTemplate = (props) => {
  const navigate = useNavigate();
  const { displayformDetails, displayFormList, setDisplayformDetails, setResultFormData, isFormVisible, setFormVisible }: any = useContext(AppContext);
  const theme = useTheme();
  const matches = useMediaQuery('(min-width:900px)');

  // Ensure displayformDetails is initialized properly when form is created
  useEffect(() => {
    // Only initialize if displayformDetails is null or undefined
    if (!displayformDetails) {
      setDisplayformDetails({
        name: '',
        description: '',
      });
    }
  }, [displayformDetails, setDisplayformDetails]);

  const handleClick = async () => {
    const { name, description } = displayformDetails;

    console.log("displayFormList of first", displayFormList)
    // Check if name and description are not empty and proceed with the request
    if (!name || !description) {
      // Display an error message or handle it in any way you want
      alert('Both name and description are required.');
      return;
    }

    const extractedObject = { name, description };

    const headers = {
      'Content-Type': 'application/json',
    };

    try {
      const res = await axios.post(`${BASE_URL}/form`, JSON.stringify(extractedObject), {
        headers: headers,
      });
      console.log('response', res);
      setResultFormData(res.data); // Store the response
    } catch (error) {
      console.error('Error posting data:', error);
    }
    navigate('/en/setting/form-templates/survey/detail', {
      state: {
        name: displayformDetails?.name || '', // Passing name as state
        description: displayformDetails?.description || '' // Passing description as state
      }
    });
  };

  const handleClickCancel = () => {
    setFormVisible(false);
    navigate(ROUTES.SETTING_FORM_TEMPLATE.main.href); // Navigate to the main form templates page
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDisplayformDetails({ ...displayformDetails, [name]: value });
  };

  return (
    <>
      <Grid
        container
        sx={{
          border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
          borderRadius: (theme: any) => theme.spacing(4.5),
          boxShadow: (theme: any) => theme.shadows[11],
          backgroundColor: (theme: any) => theme.palette.grey[100],
          overflow: 'hidden',
          mr: { lg: 3, xs: 2 },
          ml: { lg: 3, xs: 2 },
          width: 'auto',
          justifyContent: {
            xs: 'center',
            lg: 'start',
          },
        }}
      >
        {matches && (
          <Grid item xl={2.5} lg={3} md={3}>
            <FormTemplateSideBar />
          </Grid>
        )}
        {isFormVisible && (
          <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2}>
            <Grid
              container
              p={2}
              lg={8}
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
              <Grid container justifyContent="space-between" alignItems="center">
                <Body2 fontWeight={600} fontSize={20}>
                  New Form Template
                </Body2>
              </Grid>
              <Grid item mt={3}>
                <Body2
                  sx={{
                    color: '#808080',
                    fontWeight: 500,
                  }}
                  mb={1}
                >
                  Enter a name and optional description. The name will be visible to clients and the description will appear when filling out the form.
                </Body2>
              </Grid>
              <Grid item mt={3}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  Name
                </Body2>
                <InputText
                  name="name"
                  value={displayformDetails?.name || ''} // Safe access with fallback to empty string
                  onChange={handleChange}
                  size="small"
                  placeholder="Enter a name"
                />
              </Grid>
              <Grid item mt={3}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  Description
                </Body2>
                <InputText
                  name="description"
                  value={displayformDetails?.description || ''} // Safe access with fallback to empty string
                  onChange={handleChange}
                  size="small"
                  multiline
                  rows={3}
                  placeholder="Enter an optional description"
                />
              </Grid>
              <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
                <Button variant="outlined" onClick={handleClickCancel}>
                  Cancel
                </Button>
                <Button
                  sx={{ borderRadius: '10px !important', px: 4 }}
                  variant="contained"
                  onClick={handleClick}
                >
                  Create
                </Button>
              </Box>
            </Grid>
          </Grid>
        )}
      </Grid>
    </>
  );
};
