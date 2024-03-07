import { useState } from 'react';
import { useParams } from 'react-router';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '@mui/system';
import { useUpdateCategoryMutation } from 'apis/Category/categoryApi';
import { useGetServicesQuery } from 'apis/Service/serviceApis';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';

export const EditCategory = () => {
  const [catName, setCatName] = useState();

  const theme = useTheme();

  const { id } = useParams();

  const { data } = useGetServicesQuery();

  const updateCategoryMutation = useUpdateCategoryMutation();

  const catTitle = data?.results?.find((cat) => cat.id === id).name || '';

  const navigate = useNavigate();

  const handleClick = () => {
    updateCategoryMutation.mutate({
      id: id,
      name: catName,
      type: 'service',
    });
  };
  return (
    <Grid
      container
      p={2}
      lg={8}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '600px', // Default width for larger screens
        [theme.breakpoints.down('sm')]: {
          width: 'auto', // Set width to auto for screens under 800px
        },
        marginLeft: '40px',
        marginTop: '40px',
      }}
      direction='column'
    >
      <Grid item>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
            fontSize: '20px',
          }}
          p={2}
          mb={2}
        >
          Details
        </Body2>
      </Grid>
      <Grid item ml={2}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={1}
        >
          Category Name
        </Body2>
        <InputText
          size='small'
          placeholder={catTitle}
          onChange={(e) => setCatName(e.target.value)}
        />
      </Grid>
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
        <Button variant='outlined' onClick={() => navigate(-1)}>
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 4 }}
          variant='contained'
          onClick={handleClick}
        >
          Save
        </Button>
      </Box>
    </Grid>
  );
};
