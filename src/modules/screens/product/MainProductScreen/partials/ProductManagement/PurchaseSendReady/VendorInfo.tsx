import { Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';

import { Body1, Body2 } from '@flyksoft/design/components';
import { formatEnglishDate } from 'helpers/date';

const VendorInfo = ({ purchaseOrder }) => {
  const { t } = useTranslation();
  return (
    <>
      {' '}
      <Grid item lg={12} mt={3}>
        <Body2 mb={1} fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
          {t('Vendor')}
        </Body2>
        <Body1 fontSize={15} fontWeight={500}>
          {purchaseOrder?.vendor?.name}
        </Body1>
      </Grid>
      <Grid item lg={12} mt={3}>
        <Body2 mb={1} fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
          {t('Address')}
        </Body2>
        <Body1 fontSize={15} fontWeight={500}>
          {purchaseOrder?.vendor?.address}
        </Body1>
      </Grid>
      <Grid item lg={12} mt={3}>
        <Body2 mb={1} fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
          {t('Date')}
        </Body2>
        <Body1 fontSize={15} fontWeight={500}>
          {purchaseOrder?.orderDate ? formatEnglishDate(purchaseOrder?.orderDate) : null}
        </Body1>
      </Grid>
      <Grid item lg={12} mt={3}>
        <Body2 mb={1} fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
          {t('Email')}
        </Body2>
        <Body1 fontSize={15} fontWeight={500}>
          {purchaseOrder?.vendor?.email}
        </Body1>
      </Grid>
      <Grid item lg={12} mt={3}>
        <Body2 mb={1} fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
          {t('Phone Number')}
        </Body2>
        <Body1 fontSize={15} fontWeight={500}>
          {purchaseOrder?.vendor?.phone}
        </Body1>
      </Grid>
    </>
  );
};

export default VendorInfo;
