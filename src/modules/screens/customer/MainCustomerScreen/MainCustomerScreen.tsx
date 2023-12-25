import { Box } from '@flyksoft/design';

import { CustomerOverview } from './partials/CustomerOverview/CustomerOverview';
import { TableSearchAndFilter } from './partials/TableSearchAndFilter';

const MainCustomerScreen = () => {
  return (
    <Box
      sx={{
        pl: 5,
        pr: 3,
      }}
    >
      <TableSearchAndFilter />
      <CustomerOverview />
    </Box>
  );
};

export default MainCustomerScreen;
