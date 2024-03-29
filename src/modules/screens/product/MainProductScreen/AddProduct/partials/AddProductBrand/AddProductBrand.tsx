import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '@mui/system';
import { useCreateBrand } from 'apis/Brand/BrandApi';

import {
  Body1,
  Body2,
  Box,
  Button,
  InputText,
} from '@flyksoft/design/components';
import { Divider, Grid } from '@flyksoft/design/components/importer';
import { BRANCH_ID } from '@flyksoft/helpers/constants';

export const AddProductBrand = () => {
  const [brand, setBrand] = useState('');
  const navigate = useNavigate();
  const theme = useTheme();
  const createBrand = useCreateBrand(BRANCH_ID);
  const handleCreate = () => {
    createBrand.mutate(brand);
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
        New Brand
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
          Brand Name
        </Body2>
        <InputText
          size='small'
          placeholder='e.g. Shampoo'
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
        />
      </Grid>
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
        <Button variant='outlined' onClick={() => navigate(-1)}>
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 4 }}
          variant='contained'
          onClick={handleCreate}
        >
          Create
        </Button>
      </Box>
    </Grid>
  );
};
