import { Box } from '@flyksoft/design';

import { CustomerOverview } from './partials/CustomerOverview/CustomerOverview';
import { TableSearchAndFilter } from './partials/TableSearchAndFilter';

const MainCustomerScreen = () => {
  return (
    <Box
      sx={{
        pl: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
      }}
    >
      <TableSearchAndFilter />
      <CustomerOverview />
    </Box>
  );
};

export default MainCustomerScreen;
