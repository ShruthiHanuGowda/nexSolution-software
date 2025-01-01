import { Skeleton, Theme } from '@mui/material';
import { useTheme } from '@mui/system';
import {
  useGetCategoryDetailsQuery,
  useUpdateCategoryMutation,
} from 'apis/Category/categoryApi';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router';
import { useNavigate } from 'react-router-dom';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';

const EditCategory = () => {
  const [catName, setCatName] = useState('');
  const [loading, setLoading] = useState<boolean>(false);
  const { t } = useTranslation();
  const theme = useTheme();

  const { id } = useParams();

  const updateCategoryMutation = useUpdateCategoryMutation();

  const { isLoading, data: categoryDetail } = useGetCategoryDetailsQuery(id!);

  const navigate = useNavigate();

  const handleClick = async () => {
    setLoading(true);
    await updateCategoryMutation.mutateAsync({
      id: id!,
      name: catName!,
      type: 'service',
    });
    setLoading(false);
  };

  useEffect(() => {
    setCatName(categoryDetail?.name ?? '');
  }, [categoryDetail]);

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
      {
        isLoading && (
          <>
            <Skeleton variant="rectangular" width={"100%"} height={10} sx={{ mt: 1 }} />
            <Skeleton variant="rectangular" width={"100%"} height={30} sx={{ mt: 1 }} />
          </>
        )
      }
      {!isLoading &&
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
            value={catName}
            onChange={(e) => setCatName(e.target.value)}
          />
        </Grid>
      }
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
        <Button variant='outlined' onClick={() => navigate(-1)}>
          {t('Cancel')}
        </Button>
        <Button
          loading={loading}
          sx={{ px: 4 }}
          variant='contained'
          onClick={handleClick}
        >
          {t('Save')}
        </Button>
      </Box>
    </Grid>
  );
}
export default EditCategory;
