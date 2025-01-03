import { useTheme } from '@mui/system';
import { useCreateCategoryMutation } from 'apis/Category/categoryApi';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Box, Divider, Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';

const AddCategory = () => {
  const theme = useTheme();
  const [catName, setCatName] = useState('');
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();
  const createCategoryMutation = useCreateCategoryMutation();
  const error = createCategoryMutation.error as string;
  const { t } = useTranslation();
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await createCategoryMutation.mutateAsync({
        name: catName,
        type: 'service',
      });
      setLoading(false);
      navigate('/en/services/add-service');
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
        width: '600px', // Default width for larger screens
        [theme.breakpoints.down('sm')]: {
          width: 'auto', // Set width to auto for screens under 800px
        },
      }}
      direction='column'
    >
      <Body1 fontWeight={900} fontSize={20} m={1} mb={3}>
        {t('New Category')}
      </Body1>
      <Divider sx={{mb:2}} />
      <Grid item mb={2} mt={2}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 400,
          }}
          mb={1}
        >
          {t('Category Name')}
        </Body2>
        <InputText
          size='small'
          placeholder={t('e.g. Long Cut')}
          value={catName}
          onChange={(e) => setCatName(e.target.value)}
        />
      </Grid>
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
        <Button variant='outlined' onClick={() => navigate('/en/services')}>
          {t('Cancel')}
        </Button>
        <Button
          loading={loading}
          sx={{ px: 4 }}
          variant='contained'
          onClick={handleSubmit}
        >
          {t('Create')}
        </Button>
      </Box>
      {error && <p>{error}</p>}
    </Grid>
  );
};

export default AddCategory;