import { useTranslation } from 'react-i18next';

import { Body1, Body2 } from '@flyksoft/design/components';
import { Grid } from '@flyksoft/design/components/importer';
export const ServiceHome = () => {
  const { t } = useTranslation();

  return (
    <Grid container p={4}>
      <Grid item lg={12}>
        <Body1 fontSize={24} fontWeight={600} sx={{ color: '#101010' }}>
          {t('Manage Your Services')}
        </Body1>
      </Grid>
      <Grid item lg={12} mt={3}>
        <Body2
          fontSize={16}
          fontWeight={500}
          sx={{ color: '#808080', maxWidth: '500px', lineHeight: '30px' }}
        >
          {t(
            'You can create new service categories and services or change the details (e.g. price, duration) of existing services.'
          )}
        </Body2>
      </Grid>

      {/* <FullCalendar
        plugins={[dayGridPlugin]}
        initialView='dayGridMonth'
        weekends={false}
        events={[
          { title: 'event 1', date: '2019-04-01' },
          { title: 'event 2', date: '2019-04-02' },
        ]}
      /> */}
    </Grid>
  );
};
