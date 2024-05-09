import { useEffect, useState } from 'react';
import {
  Autocomplete,
  CircularProgress,
  styled,
  TextField,
  Typography,
} from '@mui/material';
import { useGetServicesEmployeeQuery } from 'apis/Service/serviceApis';

import { Body2, Box, Divider, InputText } from '@flyksoft/design/components';
import { TrashSvg } from '@flyksoft/icons/svg';

const ProductCheckoutComponent = ({
  service,
  index,
  services,
  setServices,
}) => {
  const [selectedEmployee, setSelectedEmployee] = useState(service.employee);
  const [price, setPrice] = useState(service.price);
  const [showPrice, setShowPrice] = useState(false);

  const { data: servicesEmployee, isLoading } = useGetServicesEmployeeQuery(
    service.service,
    ''
  );
  const employeesList =
    servicesEmployee?.results?.map((item) => ({
      label: item?.name,
      id: item?.id,
      duration: item?.duration,
      price: item?.price,
    })) || [];

  const deleteService = (index) => {
    // Delete the service from the services state
    const updatedServices = services.filter((service, i) => i !== index);
    setServices(updatedServices);
  };

  const updateServicePrice = (index, newPrice) => {
    const updatedServices = [...services];

    updatedServices[index].price = newPrice;

    setServices(updatedServices);
  };

  const handlePriceChange = (e) => {
    const newPrice = e.target.value;

    setPrice(newPrice);
    updateServicePrice(index, newPrice);
  };
  useEffect(() => {
    // Check if employeesList is populated and selectedEmployee is not set
    if (employeesList.length > 0 && !selectedEmployee) {
      const selected = employeesList.find(
        (employee) => employee.id === service.employee
      );
      setSelectedEmployee(selected?.id);
    }
  }, [employeesList, selectedEmployee, service]);
  return (
    <Box key={index}>
      <Box sx={{ p: 3, display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
          <Body2 sx={{ fontSize: '14px', fontWeight: '600' }}>
            {service.label}
          </Body2>
          <TrashSvg fill='#808080' onClick={() => deleteService(index)} />
        </Box>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 2,
          }}
        >
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              <Body2 sx={{ fontSize: '12px', color: '#808080', mr: 1 }}>
                Price
              </Body2>
              {!showPrice ? (
                <Typography fontSize={14} fontWeight={500} color='#101010'>
                  AED {service.price}
                </Typography>
              ) : (
                <InputText
                  sx={{
                    '& .MuiInputBase-input': {
                      width: '100px',
                      padding: '6px !important',
                    },
                  }}
                  value={price}
                  onChange={handlePriceChange}
                />
              )}
            </Box>
          </Box>
          <Box onClick={() => setShowPrice(!showPrice)}>
            <Typography fontSize={12} fontWeight={500} color='#5546A0'>
              Change price
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', gap: 1, mb: 2, alignItems: 'center' }}>
          <Body2 sx={{ fontSize: '12px', color: '#808080' }}>with</Body2>
          {isLoading ? (
            <CircularProgress
              sx={{
                width: '40px !important',
                height: '40px !important',
              }}
            />
          ) : (
            <StyledAutocomplete
              disablePortal
              id='employee'
              value={
                employeesList.find(
                  (employee) => employee.id === selectedEmployee
                )?.label
              }
              options={employeesList}
              sx={{}}
              onChange={(event, newValue) => {
                if (newValue) {
                  setSelectedEmployee(newValue.id);
                  const selectedService = services.find(
                    (item) => item.service === service.service
                  );

                  selectedService.employee = newValue.id;
                  selectedService.price = newValue.price;
                  selectedService.duration = newValue.duration;
                }
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  placeholder='Employee'
                  variant='standard'
                />
              )}
            />
          )}
        </Box>
      </Box>
      <Divider />
    </Box>
  );
};
export default ProductCheckoutComponent;

const StyledAutocomplete = styled(Autocomplete)({
  pl: { lg: 5, xs: 4 },
  alignContent: 'center',
  '&.MuiAutocomplete-root': {
    width: 'max-content',
    minWidth: '210px',
    paddingLeft: 0,
  },
  '& .MuiTypography-root': {
    fontSize: '14px',
    fontWeight: 600,
  },

  '& .MuiInputBase-root': {
    border: 'unset !important',
    borderRadius: 0,
    height: 'unset',
    padding: '5px',
  },
  '& .MuiInputBase-root:hover': {
    border: 0,
  },
  '& .MuiInputBase-input': {
    textAlign: 'center',
    padding: '0px !important',
    border: 'unset',
  },
  '& .MuiInputBase-root:focus-within': {
    border: 0,
  },
  '& .MuiInput-root::before': {
    borderBottom: 'unset',
  },
  '& .MuiInput-root:hover::before': {
    borderBottom: 'unset',
  },
  '& .MuiAutocomplete-input': {
    fontSize: '14px',
    fontWeight: 500,
    height: 'unset',
  },
  '.MuiAutocomplete-popupIndicator': {
    border: 'unset !important',
    boxShadow: 'unset !important',
  },
  '& .MuiAutocomplete-clearIndicator': {
    display: 'none',
  },
});
