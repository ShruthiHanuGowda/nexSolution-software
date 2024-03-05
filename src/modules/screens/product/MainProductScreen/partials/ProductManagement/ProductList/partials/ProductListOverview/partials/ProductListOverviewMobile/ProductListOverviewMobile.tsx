import { Box } from '@flyksoft/design';

import { PLOA } from './partials/PLOA';

export const ProductListOverviewTableMobile = () => {
  return (
    <Box sx={{ flex: 1 }}>
      <PLOA
        title='Name'
        accordionSummary='Martin Peter'
        email='tarapeterson@gmail.com'
        phoneNumber='+97466441985'
        membership='silver'
      />
      <PLOA
        accordionSummary='Martin Peter'
        email='tarapeterson@gmail.com'
        phoneNumber='+97466441985'
        membership='silver'
      />
    </Box>
  );
};
