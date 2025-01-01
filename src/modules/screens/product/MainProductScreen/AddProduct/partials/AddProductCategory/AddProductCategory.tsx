import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { styled } from '@mui/material';
import { useTheme } from '@mui/system';
import { useCreateCategoryMutation } from 'apis/Category/categoryApi';

import {
  Body1,
  Body2,
  Box,
  Button,
  InputText,
} from '@flyksoft/design/components';
import { Divider, Grid } from '@flyksoft/design/components/importer';

const AddProductCategory = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const [catName, setCatName] = useState('');
  const createCategoryMutation = useCreateCategoryMutation();
  const error = createCategoryMutation.error;
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createCategoryMutation.mutateAsync({
        name: catName,
        type: 'product',
      });
      navigate('/en/product/add-product');
    } catch (error) {}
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
        width: '600px',
        [theme.breakpoints.down('sm')]: {
          width: 'auto',
        },
      }}
      direction='column'
    >
      <Body1 fontWeight={900} fontSize={20} m={1} mb={3}>
        New Category
      </Body1>
      <Divider mb={2} />
      <Grid item mb={2} mt={2}>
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

        {error && <ErrorTitle>{error?.message}</ErrorTitle>}
      </Grid>
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
        <Button variant='outlined' onClick={() => navigate(-1)}>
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

export default AddProductCategory;
const ErrorTitle = styled('p')({
  color: 'red',
  marginTop: '6px',
});
