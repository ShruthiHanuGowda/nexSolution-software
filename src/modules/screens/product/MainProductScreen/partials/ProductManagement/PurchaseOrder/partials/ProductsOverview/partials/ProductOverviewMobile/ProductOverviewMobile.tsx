import { Box } from '@flyksoft/design';

import { ProductOverviewAccordion } from './partials/ProductOverviewAccordion';

export const ProductOverviewTableMobile = () => {
  return (
    <Box sx={{ flex: 1 }}>
      <ProductOverviewAccordion
        title='Name'
        accordionSummary='Martin Peter'
        email='tarapeterson@gmail.com'
        phoneNumber='+97466441985'
        membership='silver'
      />
      <ProductOverviewAccordion
        accordionSummary='Martin Peter'
        email='tarapeterson@gmail.com'
        phoneNumber='+97466441985'
        membership='silver'
      />
    </Box>
  );
};
