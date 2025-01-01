import { useTranslation } from 'react-i18next';

import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';

const ProductHome = () => {
  const { t } = useTranslation();

  return (
    <Grid container p={4}>
      <Grid item lg={12}>
        <Body1 fontSize={24} fontWeight={600} sx={{ color: '#101010' }}>
          {t('Manage Your Products')}
        </Body1>
      </Grid>
      <Grid item lg={12} mt={3}>
        <Body2
          fontSize={16}
          fontWeight={600}
          sx={{ color: '#808080', maxWidth: '500px', lineHeight: '30px' }}
        >
          {t('Create or edit products and manage product categories.')}
        </Body2>
      </Grid>
    </Grid>
  );
};
export default ProductHome;
