import { useDeleteCustomerMutation } from 'apis/Customer/customerApi';
import { useState } from 'react';

import { Box } from '@flyksoft/design';
import AlertModal from '@flyksoft/modules/Components/Share/AlertModal';

import { CustomerOverviewAccordion } from './partials';

export const CustomerOverviewTableMobile = ({ customers }) => {
  const [selectDeleteCustomer, setSelectDeleteCustomer] = useState<{
    id: string;
    name: string;
  } | null>();

  const deleteCustomer = useDeleteCustomerMutation();

  const handleDelete = () => {
    if (!selectDeleteCustomer) {
      return;
    }
    deleteCustomer.mutate(selectDeleteCustomer?.id!);
    setSelectDeleteCustomer(null);
  };
  return (
    <>
      <AlertModal
        body='This action cannot be undone. Are you sure you want to proceed?'
        title={`Delete Customer ${selectDeleteCustomer?.name}`}
        isOpen={Boolean(selectDeleteCustomer?.id)}
        onClose={() => setSelectDeleteCustomer(null)}
        onCancel={() => setSelectDeleteCustomer(null)}
        onSubmit={() => handleDelete()}
        cancelText='Cancel'
        submitText='Delete'
      />
      <Box sx={{ flex: 1 }}>
        {customers?.map((customer) => (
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
