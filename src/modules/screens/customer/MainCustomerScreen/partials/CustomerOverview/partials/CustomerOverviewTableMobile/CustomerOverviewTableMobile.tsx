import { Box } from '@flyksoft/design';

import { CustomerOverviewAccordion } from './partials';

export const CustomerOverviewTableMobile = () => {
  return (
    <Box sx={{ flex: 1 }}>
      <CustomerOverviewAccordion
        title='Name'
        accordionSummary='Martin Peter'
        email='tarapeterson@gmail.com'
        phoneNumber='+97466441985'
        membership='silver'
      />
      <CustomerOverviewAccordion
        accordionSummary='Martin Peter'
        email='tarapeterson@gmail.com'
        phoneNumber='+97466441985'
        membership='silver'
      />
    </Box>
  );
};
