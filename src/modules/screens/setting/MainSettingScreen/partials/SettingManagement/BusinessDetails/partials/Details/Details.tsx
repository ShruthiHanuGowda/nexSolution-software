import { useTheme } from '@mui/system';
import { useBusinessDetails } from 'apis/settings/Business/business';
import { FunctionComponent } from 'react';
import { useTranslation } from 'react-i18next';

import { Body2 } from '@flyksoft/design/components';
import { Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';

import { CLIENT_BASE_URL, IS_PRODUCTION, PRODUCTION_BASE_URL } from '@flyksoft/helpers/constants';
import DetailsRow from './partials/DetailsRow';

interface Props {
  setEditMode: (value: boolean) => void;
  isSmallScreen: boolean;
}

export const Details: FunctionComponent<Props> = ({ isSmallScreen, setEditMode }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { businessDetails, businessDetailsLoading: isLoading } =
    useBusinessDetails();
  const getShareableBookingLink = () => {
    if (IS_PRODUCTION) {
      return `${PRODUCTION_BASE_URL}/BusinessSalons/${businessDetails?.id}`;
    } else {
      return `${CLIENT_BASE_URL}/BusinessSalons/${businessDetails?.id}`;
    }
  };
  return (
    <Grid
      container
      p={2}
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        border: (theme) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme) => theme.palette.background.paper,
        width: isSmallScreen ? '100%' : '700px',
        [theme.breakpoints.down('sm')]: {
          width: 'auto',
        },
      }}
      direction='column'
      mt={4}
      mb={20}
    >
      <Grid item lg={8}>
        <Grid container justifyContent='space-between' alignItems='center'>
          <Body2 fontWeight={600} fontSize={20}>
            {t('Details')}
          </Body2>
          <Button
            sx={{
              borderRadius: (theme) => theme.spacing(1.5),
              backgroundColor: (theme) => theme.palette.background.paper,
              border: (theme) =>
                `1px solid ${theme.palette.grey[400]} !important`,
              color: 'black !important',
              padding: isSmallScreen ? '6px 12px' : '8px 16px',
              fontSize: isSmallScreen ? '14px !important' : '16px !important',
              p: 1,
              py: 1,
              pl: 2,
              pr: 2,
            }}
            variant='outlined'
            size='small'
            startIcon={<EditSvg />}
            onClick={() => setEditMode(true)}
          >
            {t('Edit')}
          </Button>
        </Grid>

        <DetailsRow
          title={t('Business Name')}
          value={businessDetails?.name}
          isLoading={isLoading}
        />
        <DetailsRow
          title={t('Business Email')}
          value={businessDetails?.email}
          isLoading={isLoading}
        />
        <DetailsRow
          title={t('Website')}
          value={getShareableBookingLink()}
          isLoading={isLoading}
          isTag={true}
        />
        <DetailsRow
          title={t('Country')}
          value={businessDetails?.country}
          isLoading={isLoading}
        />
        <DetailsRow
          title={t('Currency')}
          value={businessDetails?.currencyType}
          isLoading={isLoading}
        />
      </Grid>
    </Grid>
  );
};
