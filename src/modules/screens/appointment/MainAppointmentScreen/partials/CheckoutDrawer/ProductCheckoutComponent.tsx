import { useEffect, useState } from 'react';
import ExpandLess from '@mui/icons-material/ExpandLess';
import {
  Autocomplete,
  Box,
  CircularProgress,
  Collapse,
  Divider,
  List,
  ListItemButton,
  styled,
  TextField,
  Typography,
} from '@mui/material';
import { useGetEmployees } from 'apis/Employee/EmployeeApis';
import { useGetServicesEmployeeQuery } from 'apis/Service/serviceApis';
import { useAtomValue } from 'jotai';

import { Body2, InputText } from '@flyksoft/design/components';
import { ArrowRight, TrashSvg } from '@flyksoft/icons/svg';

import { appintmentTimeAtom } from '../../MainAppointmentScreen';
const ProductCheckoutComponent = ({
  product,
  index,
  products,
  setProducts,
}) => {
  const selectedAppintmentTime = useAtomValue(appintmentTimeAtom);

  const [selectedEmployee, setSelectedEmployee] = useState(
    selectedAppintmentTime.employee
  );
  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState(product.price);
  const [showPrice, setShowPrice] = useState(false);
  const [open, setOpen] = useState(false);
  const [employeeQuery, setEmployeeQuery] = useState('');
  console.log('productttt', selectedAppintmentTime);

  const { data: servicesEmployee, isLoading } = useGetServicesEmployeeQuery(
    product.service,
    ''
  );

  const { data: employees, isLoading: employeesLoading } = useGetEmployees(
    employeeQuery,
    false
  );
  const employeesList =
    employees?.results?.map((item) => ({
      label: item?.name,
      id: item?.id,
      duration: item?.duration,
      price: item?.price,
    })) || [];

  const deleteService = (index) => {
    // Delete the service from the services state
    const updatedServices = products.filter((service, i) => i !== index);
    setProducts(updatedServices);
  };

  const updateProductPrice = (index, newPrice) => {
    const updatedProducts = [...products];

    updatedProducts[index].price = newPrice;

    setProducts(updatedProducts);
  };

  const handlePriceChange = (e) => {
    const newPrice = Number(e.target.value);

    setPrice(newPrice);
    const totalPrice = newPrice * quantity;
    updateProductPrice(index, totalPrice);
  };

  const handleQuantityChange = (e) => {
    const newQuantity = Number(e.target.value);

    setQuantity(newQuantity);
    const newPrice = Number(price) * newQuantity;
    console.log('newPrice', price, newQuantity, newPrice);
    updateProductPrice(index, newPrice);
  };

  useEffect(() => {
    // Check if employeesList is populated and selectedEmployee is not set
    if (employeesList.length > 0 && !selectedEmployee) {
      const selected = employeesList.find(
        (employee) => employee.id === product.employee
      );
      setSelectedEmployee(selected?.id);
    }
  }, [employeesList, selectedEmployee, product]);

  const handleClick = () => {
    setOpen(!open);
  };
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', mt: 1 }}>
      <List
        sx={{
          pl: 3,
          width: '100%',
          maxWidth: 360,
          bgcolor: 'background.paper',
          '& .MuiButtonBase-root': {
            paddingLeft: 0,
            paddingBottom: 0,
          },
          '&. MuiList-root': {
            paddingBottom: 0,
          },
        }}
        component='nav'
        aria-labelledby='nested-list-subheader'
      >
        <ListItemButton onClick={handleClick}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              width: '100%',
              alignItems: 'center',
            }}
          >
            <Box sx={{ display: 'flex' }}>
              {open ? <ExpandLess /> : <ArrowRight />}
              <Body2
                sx={{ fontSize: '14px', fontWeight: '600', ml: 2, mt: '2px' }}
              >
                {product.label}
              </Body2>
            </Box>
            {open ? (
              <TrashSvg fill='#808080' onClick={() => deleteService(index)} />
            ) : (
              <Typography fontSize={14} fontWeight={500} color='#101010'>
                AED {product.price}
              </Typography>
            )}
          </Box>
        </ListItemButton>
        <Collapse in={open} timeout='auto' unmountOnExit>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mt: 2,
              pl: 5,
            }}
          >
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Body2 sx={{ fontSize: '12px', color: '#808080', mr: 1 }}>
                  Quantity
                </Body2>
                <InputText
                  sx={{
                    '& .MuiInputBase-input': {
                      width: '25px',
                      padding: '6px !important',
                    },
                  }}
                  value={quantity}
                  onChange={handleQuantityChange}
                />
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Body2 sx={{ fontSize: '12px', color: '#808080', mr: 1 }}>
                  Price
                </Body2>
                {!showPrice ? (
                  <Typography
                    fontSize={14}
                    fontWeight={500}
                    color='#101010'
                    sx={{ display: 'flex', gap: 1 }}
                  >
                    {/* <Typography fontSize={12}>AED</Typography> */}
                    {price}
                  </Typography>
                ) : (
                  <InputText
                    sx={{
                      '& .MuiInputBase-input': {
                        width: '25px',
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
        </Collapse>
      </List>
      <Box sx={{ display: 'flex', gap: 1, mb: 2, alignItems: 'center', pl: 8 }}>
        <Body2 sx={{ fontSize: '12px', color: '#808080' }}>sold by</Body2>
        {isLoading ? (
          <CircularProgress
            sx={{
              width: '40px !important',
              height: '40px !important',
            }}
          />
        ) : (
          <StyledAutocomplete
            // value={employeeQuery}
            // onChange={(e) => setEmployeeQuery(e.target.value)}
            disablePortal
            id='employee'
            value={
              employeesList.find((employee) => employee.id === selectedEmployee)
                ?.label
            }
            options={employeesList}
            sx={{}}
            onChange={(event, newValue) => {
              if (newValue) {
                setSelectedEmployee(newValue.id);
                const selectedService = products.find(
                  (item) => item.service === product.service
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
  '& .MuiFormControl-root': {
    height: 'unset',
  },
});
