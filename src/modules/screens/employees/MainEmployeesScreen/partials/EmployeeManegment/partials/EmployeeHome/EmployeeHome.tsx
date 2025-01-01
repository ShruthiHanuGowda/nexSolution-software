import { useTranslation } from 'react-i18next';

import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';

const EmployeeHome = () => {
  const { t } = useTranslation();
  return (
    <Grid container p={4} ml={3} sx={{width:'500px'}}>
      <Grid item lg={12}>
        <Body1 fontSize={24} fontWeight={600} sx={{ color: '#101010' }}>
          {t('Manage Your Employees')}
        </Body1>
      </Grid>
      <Grid item lg={12} mt={3}>
        <Body2
          fontSize={16}
          fontWeight={600}
          sx={{ color: '#808080', maxWidth: '500px', lineHeight: '30px' }}
        >
          {t(
            'You can create new employee or change the details, Service and work hours of existing employees.'
          )}
        </Body2>
      </Grid>
    </Grid>
  );
};
export default EmployeeHome;