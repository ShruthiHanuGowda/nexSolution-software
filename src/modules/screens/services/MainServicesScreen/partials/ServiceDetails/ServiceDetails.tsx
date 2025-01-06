import { Theme } from '@mui/material';
import { useTheme } from '@mui/system';
import { useGetServiceDetailsQuery } from 'apis/Service/serviceApis';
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

const ServiceDetails = () => {
  const theme = useTheme();

  const navigate = useNavigate();
  const { id } = useParams();
  const { isLoading, data: serviceDetail } = useGetServiceDetailsQuery(id!);
  const { t } = useTranslation();

  const categoryData = [
    { title: t('Service Code'), description: serviceDetail?.code },
    { title: t('Service Name'), description: serviceDetail?.name },
    { title: t('Category Name'), description: serviceDetail?.category.name },
    { title: t('Duration'), description: serviceDetail?.duration },
    { title: t('Price'), description: serviceDetail?.price },
    {
      title: t('Service At Home Price'),
      description: serviceDetail?.serviceAtHomePrice,
    },
    { title: t('Vat'), description: serviceDetail?.vat?.amount },
    { title: t('Loyalty Point'), description: serviceDetail?.loyaltyPoint },
  ];
  return (
    <Grid
      container
      p={2}
      lg={9}
      sx={{
        borderRadius: (theme: Theme) => theme.spacing(2.5),
        border: (theme: Theme) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: Theme) => theme.palette.background.paper,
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
            backgroundColor: (theme: Theme) => theme.palette.background.paper,
            border: (theme: Theme) =>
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
      {
        isLoading && (
          <>
          <Skeleton variant="rectangular" sx={{mt: 1}} width={"100%"} height={10} />
          <Skeleton variant="rectangular" sx={{mt: 1}} width={"100%"} height={60} />
          <Skeleton variant="rectangular" sx={{mt: 1}} width={"100%"} height={10} />
          <Skeleton variant="rectangular" sx={{mt: 1}} width={"100%"} height={60} />
          <Skeleton variant="rectangular" sx={{mt: 1}} width={"100%"} height={10} />
          <Skeleton variant="rectangular" sx={{mt: 1}} width={"100%"} height={60} />
          </>
        )
      }
      {!isLoading && categoryData.map((data) => (
        <Grid item mt={2.5}>
          <Body1
            sx={{
              color: '#808080',
            }}
            fontWeight={600}
            fontSize={16}
            mb={0.5}
          >
            {data.title}
          </Body1>
          <Body2 fontSize={15} fontWeight={500}>
            {data.description}
          </Body2>
        </Grid>
      ))}
    </Grid>
  );
};

export default ServiceDetails;
