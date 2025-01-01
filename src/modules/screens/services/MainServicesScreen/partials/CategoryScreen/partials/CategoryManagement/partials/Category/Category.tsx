import { useTheme } from '@mui/system';
import { useGetCategoryDetailsQuery } from 'apis/Category/categoryApi';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';

import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';
import { Skeleton } from '@mui/material';

const Category = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const { id } = useParams();

  const { isLoading, data: categoryDetail } = useGetCategoryDetailsQuery(id!);

  const navigate = useNavigate();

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
      }}
      direction='column'
    >
      <Grid container justifyContent='space-between' alignItems='center'>
        <Body2 fontWeight={600} fontSize={20}>
          {t('Details')}
        </Body2>
        <Button
          sx={{
            borderRadius: (theme) => theme.spacing(1.5),
            backgroundColor: (theme: any) => theme.palette.background.paper,
            border: (theme: any) =>
              `1px solid ${theme.palette.grey[400]} !important`,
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
          onClick={() => navigate('edit')}
        >
          {t('Edit')}
        </Button>
      </Grid>
      <Grid item mt={2.5}>
        <Body1
          sx={{
            color: (theme) => theme.palette.grey[600],
          }}
          fontSize={16}
          mb={0.5}
        >
          {t('Category Name')}
        </Body1>
        {
          isLoading && (
            <>
              <Skeleton variant="rectangular" width={"50%"} height={10} sx={{ mt: 1 }} />
            </>
          )
        }
        {!isLoading &&
          <Body2 fontSize={15} fontWeight={500}>
            {categoryDetail?.name}
          </Body2>
        }
      </Grid>
      <Grid item mt={2.5}>
        <Body1
          sx={{
            color: (theme) => theme.palette.grey[600],
          }}
          fontSize={16}
          mb={0.5}
        >
          {t('Category Type')}
        </Body1>
        {
          isLoading && (
            <>
              <Skeleton variant="rectangular" width={"50%"} height={10} sx={{ mt: 1 }} />
            </>
          )
        }
        {
          !isLoading &&
          <Body2 fontSize={15} fontWeight={500}>
            {t(`${categoryDetail?.type}`)}
          </Body2>
        }
      </Grid>
    </Grid>
  );
};

export default Category;