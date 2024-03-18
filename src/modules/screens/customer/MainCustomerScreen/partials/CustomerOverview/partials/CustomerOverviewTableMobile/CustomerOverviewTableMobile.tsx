import { useState } from 'react';
import { useDeleteCustomerMutation } from 'apis/Customer/customerApi';

import { Box } from '@flyksoft/design';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import AlertModal from '@flyksoft/modules/Components/Share/AlertModal';

import { CustomerOverviewAccordion } from './partials';

export const CustomerOverviewTableMobile = ({ customers }) => {
  const [selectDeleteCustomer, setSelectDeleteCustomer] = useState<{
    id: string;
    name: string;
  }>();

  const deleteCustomer = useDeleteCustomerMutation(BRANCH_ID);

  const handleDelete = () => {
    deleteCustomer.mutate(selectDeleteCustomer.id!);
    setSelectDeleteCustomer(null);
  };
  console.log('selectDeleteCustomer', selectDeleteCustomer);
  return (
    <>
      <AlertModal
        body='This action cannot be undone. Are you sure you want to proceed?'
        title={`Delete Customer ${selectDeleteCustomer?.name}`}
        isOpen={selectDeleteCustomer?.id}
        onClose={() => setSelectDeleteCustomer(null)}
        onCancel={() => setSelectDeleteCustomer(null)}
        onSubmit={() => handleDelete()}
        cancelText='Cancel'
        submitText='Delete'
      />
      <Box sx={{ flex: 1 }}>
        {customers.map((customer) => (
          <CustomerOverviewAccordion
            key={customer.id}
            accordionSummary={customer.name}
            email={customer.email}
            phoneNumber={customer.phone}
            id={customer.id}
            setSelectDeleteCustomer={setSelectDeleteCustomer}
            // membership='-'
          />
        ))}
      </Box>
    </>
  );
};
