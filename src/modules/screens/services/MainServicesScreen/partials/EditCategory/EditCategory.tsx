import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router';
import { useNavigate } from 'react-router-dom';
import { Theme } from '@mui/material';
import { useTheme } from '@mui/system';
import {
  useGetCategoryDetailsQuery,
  useUpdateCategoryMutation,
} from 'apis/Category/categoryApi';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';

export const EditCategory = () => {
  const [catName, setCatName] = useState('');
  const { t } = useTranslation();
  const theme = useTheme();

  const { id } = useParams();

  const updateCategoryMutation = useUpdateCategoryMutation();

  const { data: categoryDetail } = useGetCategoryDetailsQuery(id!);

  const navigate = useNavigate();

  const handleClick = () => {
    updateCategoryMutation.mutate({
      id: id!,
      name: catName!,
      type: 'service',
    });
  };
  return (
    <Grid
      container
      p={2}
      lg={8}
      sx={{
        borderRadius: (theme: Theme) => theme.spacing(2.5),
        border: (theme: Theme) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: Theme) => theme.palette.background.paper,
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
            color: (theme: Theme) => theme.palette.text.primary,
            fontWeight: 600,
            fontSize: '20px',
          }}
          p={2}
          mb={2}
        >
          {t('Details')}
        </Body2>
      </Grid>
      <Grid item ml={2}>
        <Body2
          sx={{
            color: (theme: Theme) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={1}
        >
          {t('Category Name')}
        </Body2>
        <InputText
          size='small'
          placeholder={categoryDetail?.name}
          onChange={(e) => setCatName(e.target.value)}
        />
      </Grid>
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
        <Button variant='outlined' onClick={() => navigate(-1)}>
          {t('Cancel')}
        </Button>
        <Button sx={{ px: 4 }} variant='contained' onClick={handleClick}>
          {t('Save')}
        </Button>
      </Box>
    </Grid>
  );
};
