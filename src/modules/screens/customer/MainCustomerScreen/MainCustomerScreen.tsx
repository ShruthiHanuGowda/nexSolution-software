import { useState } from 'react';
import { useGetFilteredCustomer } from 'apis/Customer/customerApi';

import { Box } from '@flyksoft/design';
import { BRANCH_ID } from '@flyksoft/helpers/constants';

import { CustomerOverview } from './partials/CustomerOverview/CustomerOverview';
import { TableSearchAndFilter } from './partials/TableSearchAndFilter';

const MainCustomerScreen = () => {
  const [page, setPage] = useState(1);
  const { data: customers } = useGetFilteredCustomer(BRANCH_ID);
  return (
    <Box
      sx={{
        pl: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
      }}
    >
      <TableSearchAndFilter />
      <CustomerOverview
        customers={customers?.results}
        totalCustomers={customers?.maxItemsCount}
      />
    </Box>
  );
};

export default MainCustomerScreen;
