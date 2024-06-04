import { useGetSearchCustomers } from 'apis/Customer/customerApi';
import { useAtom } from 'jotai';

import {
  Autocomplete,
  Body2,
  Box,
  InputText,
} from '@flyksoft/design/components';
import { customerQuerySearch } from '@flyksoft/modules/screens/customer/MainCustomerScreen/partials/TableSearchAndFilter/partials';
// import { appointmentAtom } from '@flyksoft/modules/screens/appointment/MainAppointmentScreen/MainAppointmentScreen';

const SearchShowCustomer = ({
  customer,
  setCustomer,
  setShowAddCustomer,
}: any) => {
  // const [customerInfo, setcustomerInfo] = useAtom(appointmentAtom);
  const [customerFilter, setCustomerFilter] = useAtom(customerQuerySearch);
  // const { data: customers } = useGetFilteredCustomer();
  const { data: customers } = useGetSearchCustomers(' ');

  const customersList =
    customers?.results?.map(
      (customer: {
        name: any;
        id: any;
        phone: any;
        email: any;
        membership: any;
      }) => ({
        label: customer.name,
        id: customer.id,
        phone: customer.phone,
        email: customer.email,
        membership: customer.membership,
      })
    ) || [];
  return (
    <Box sx={{ pt: '0px', mb: '40px', mt: 0 }}>
      <Autocomplete
        disablePortal
        value={customersList.find((item: any) => item.id === customer)?.label}
        id='combo-box-demo'
        options={customersList}
        sx={{
          mt: 1,
          px: { lg: 0, xs: 0 },

          '& .MuiInputBase-input': {
            fontWeight: '500 !important',
            fontSize: '14px',
          },
          '& .MuiOutlinedInput-root': {
            padding: 0,
            paddingLeft: '0px',
          },
        }}
        onChange={(event, newValue) => {
          if (newValue) {
            setCustomer(newValue.id);
            // setAppointmentInfo({
            //   ...appointmentInfo,
            //   customer: newValue,
            // });
          }
        }}
        renderInput={(params) => (
          <InputText
            {...params}
            onChange={(e) => {
              setCustomerFilter({
                ...customerFilter,
                query: e.target.value,
              });
            }}
            placeholder='Search customer...'
            sx={{
              '& .MuiAutocomplete-endAdornment': {
                display: 'none',
              },
            }}
          />
        )}
        renderOption={(props, option) => (
          <Box
            component='li'
            {...props}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start !important',
              backgroundColor: '#F7F7F9',
            }}
          >
            <Body2 sx={{ fontSize: '14px', fontWeight: '500' }}>
              {option.label}
            </Body2>
            <Body2
              sx={{
                fontSize: '12px',
                fontWeight: '500',
                color: '#808080',
              }}
            >
              {option.phone}
            </Body2>
          </Box>
        )}
      />
    </Box>
  );
};

export default SearchShowCustomer;

// noOptionsText={
//   <Box
//     display='flex'
//     // sx={{ mt: 1, pl: 3, pt: 1 }}
//     flexDirection='row'
//     onClick={() => setShowAddCustomer(true)}
//   >
//     <AddSquare style={{ cursor: 'pointer', width: '14px' }} />{' '}
//     <Body2
//       alignItems='center'
//       justifyContent='center'
//       display='flex'
//       sx={{
//         ml: 1,
//         color: (theme: any) => theme.palette.primary.main,
//         cursor: 'pointer',
//       }}
//     >
//       Add Customer
//     </Body2>
//   </Box>
// }
