import { useState } from 'react';
import { Autocomplete, ListSubheader, Paper, Typography } from '@mui/material';
import { useGetEmployeesServiceSearch } from 'apis/Employee/EmployeeApis';
import {
  useAddInvoiceService,
  useGetInvoiceDetail,
} from 'apis/Invoice/invoiceApi';
import { useAtomValue, useSetAtom } from 'jotai';

import { Body2, Box, InputText } from '@flyksoft/design/components';
import { AddSquare } from '@flyksoft/icons/svg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

import { appintmentTimeAtom } from '../../MainAppointmentScreen';
import ServiceCheckoutComponent from '../CheckoutDrawer/ServiceCheckoutComponent';

const ServicesCheckout = ({ invoiceId }) => {
  const [serviceQuery, setServiceQuery] = useState(' ');
  const selectedAppintmentTime = useAtomValue(appintmentTimeAtom);

  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const setAlert = useSetAtom(alertAtom);

  const { data: searchService } = useGetEmployeesServiceSearch(
    serviceQuery,
    selectedAppintmentTime?.employee
  );
  const { data: invoiceDetails } = useGetInvoiceDetail(invoiceId);

  const addInvoiceService = useAddInvoiceService(invoiceId);

  const serviceList =
    searchService?.results?.flatMap((item) =>
      item.services.map((service) => ({
        category: item.name,
        label: service.name,
        id: service.id,
        price: service.price,
      }))
    ) || [];

  const handleAddService = (serviceId) => {
    addInvoiceService.mutate(serviceId, {
      onSuccess: () => {
        setAlert({
          open: true,
          message: 'Service successfully added!',
          severity: 'success',
        });
        setShowAutocomplete(false);
      },
    });
  };
  return (
    <Box>
      {invoiceDetails?.services?.map((service, index) => {
        return (
          <ServiceCheckoutComponent
            key={index}
            service={service}
            invoiceId={invoiceId}
          />
        );
      })}
      {showAutocomplete ? (
        <Autocomplete
          PaperComponent={({ children }) => (
            <Paper
              sx={{ backgroundColor: '#F7F7F9', border: '1px solid #E0E0E0' }}
            >
              {children}
            </Paper>
          )}
          disablePortal
          id='combo-box-demo'
          sx={{
            mt: 2,
            px: { lg: 3, xs: 4 },
            alignContent: 'center',
            '& .MuiInputBase-input': {
              fontWeight: '500 !important',
              fontSize: '14px',
            },

            '& .MuiOutlinedInput-root': {
              padding: 0,
              paddingLeft: '8px',
            },
            '& .MuiTypography-root': {
              fontSize: '14px',
              fontWeight: 600,
            },
          }}
          options={serviceList.sort(
            (a, b) => -b.category.localeCompare(a.category)
          )}
          groupBy={(option) => option.category}
          getOptionLabel={(option) => option.label}
          renderOption={(props, option) => (
            <li {...props}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  width: '100%',
                }}
              >
                <Typography sx={{ fontSize: '14px', fontWeight: '600' }}>
                  {option.label}
                </Typography>
                <Typography sx={{ fontSize: '12px', fontWeight: '600' }}>
                  AED {option.price}
                </Typography>
              </Box>
            </li>
          )}
          renderGroup={(params) => (
            <li
              key={params.key}
              style={{
                backgroundColor: '#F7F7F9',
              }}
            >
              <ul
                style={{
                  padding: 0,
                  paddingLeft: '16px',
                  backgroundColor: '#F7F7F9',
                }}
              >
                <Box>
                  <ListSubheader
                    sx={{ padding: 0, backgroundColor: '#F7F7F9' }}
                  >
                    {params.group}
                  </ListSubheader>
                </Box>
                {params.children}
              </ul>
            </li>
          )}
          onChange={(event, newValue) => {
            handleAddService(newValue?.id);
          }}
          renderInput={(params) => (
            <InputText
              {...params}
              value={serviceQuery}
              onChange={(e) => setServiceQuery(e.target.value)}
              placeholder='Search service...'
              sx={{
                '& .MuiAutocomplete-endAdornment': {
                  display: 'none',
                },
              }}
            />
          )}
        />
      ) : (
        <Box
          display='flex'
          sx={{ mt: 1, pl: 3, pt: 1 }}
          flexDirection='row'
          onClick={() => setShowAutocomplete(true)}
        >
          <AddSquare style={{ cursor: 'pointer', width: '14px' }} />{' '}
          <Body2
            alignItems='center'
            justifyContent='center'
            display='flex'
            sx={{
              ml: 1,
              color: (theme: any) => theme.palette.primary.main,
              cursor: 'pointer',
            }}
          >
            Add Service
          </Body2>
        </Box>
      )}
    </Box>
  );
};

export default ServicesCheckout;
