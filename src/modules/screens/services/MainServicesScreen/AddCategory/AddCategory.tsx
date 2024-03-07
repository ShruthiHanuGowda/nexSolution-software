import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '@mui/system';
import { useCreateCategoryMutation } from 'apis/Category/categoryApi';

import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Box, Divider, Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';

export const AddCategory = () => {
  const theme = useTheme();
  const [catName, setCatName] = useState('');
  const navigate = useNavigate();
  const createCategoryMutation = useCreateCategoryMutation();
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createCategoryMutation.mutateAsync({
        name: catName,
        type: 'service',
      });
      // Handle success (e.g., show a success message, clear the form)
    } catch (error) {
      // Handle error (e.g., show an error message)
    }
  };
  return (
    <Grid
      container
      m={{ sm: 2, md: 2, lg: 5 }}
      mr={{ sm: 0, md: 0, lg: 15 }}
      ml={{ xl: 5, lg: 0 }}
      p={2}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '600px', // Default width for larger screens
        [theme.breakpoints.down('sm')]: {
          width: 'auto', // Set width to auto for screens under 800px
        },
      }}
      direction='column'
    >
      <Body1 fontWeight={900} fontSize={20} m={1} mb={3}>
        New Category
      </Body1>
      <Divider mb={2} />
      <Grid item mb={2} mt={2}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 400,
          }}
          mb={1}
        >
          Category Name
        </Body2>
        <InputText
          size='small'
          placeholder='e.g. Haricut'
          value={catName}
          onChange={(e) => setCatName(e.target.value)}
        />
      </Grid>
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
        <Button variant='outlined' onClick={() => navigate('/en/services')}>
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 4 }}
          variant='contained'
          onClick={handleSubmit}
        >
          Create
        </Button>
      </Box>
    </Grid>
  );
};
