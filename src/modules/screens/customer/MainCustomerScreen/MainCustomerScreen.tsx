import { useGetFilteredCustomer } from 'apis/Customer/customerApi';

import { Box } from '@flyksoft/design';

import { useAtomValue } from 'jotai';
import { CustomerOverview } from './partials/CustomerOverview/CustomerOverview';
import { customerQuerySearch } from './partials/TableSearchAndFilter/partials';

const MainCustomerScreen = () => {
  const filter = useAtomValue(customerQuerySearch);
  const { data: customers } = useGetFilteredCustomer(filter);
  return (
    <Box
      sx={{
        pl: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
      }}
    >

      <CustomerOverview
        customers={customers?.results}
        totalCustomers={customers?.maxItemsCount}
      />
    </Box>
  );
};

export default MainCustomerScreen;
