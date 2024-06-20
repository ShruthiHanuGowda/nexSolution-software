import { useState } from 'react';
import ExpandLess from '@mui/icons-material/ExpandLess';
import {
  Autocomplete,
  CircularProgress,
  Collapse,
  Input,
  List,
  ListItemButton,
  styled,
  TextField,
  Typography,
} from '@mui/material';
import { Box } from '@mui/system';
import { useGetFilteredCustomer } from 'apis/Customer/customerApi';
import {
  useChangeInvoiceGiftCustomer,
  useChangeInvoiceGiftValuePrice,
  useDeleteInvoiceItem,
} from 'apis/Invoice/invoiceApi';
import { useSetAtom } from 'jotai';

import { Body2 } from '@flyksoft/design/components';
import { ArrowRight, TrashSvg } from '@flyksoft/icons/svg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

const GiftCertificate = ({ invoiceId, giftCertificate }) => {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(giftCertificate?.value);
  const [price, setPrice] = useState(giftCertificate?.price);
  const [customer, setCustomer] = useState('');
  const setAlert = useSetAtom(alertAtom);

  const { data: customers, isLoading } = useGetFilteredCustomer();

  const deleteInvoiceGift = useDeleteInvoiceItem(invoiceId, 'giftCertificate');

  const handleDelete = () => {
    deleteInvoiceGift.mutate(giftCertificate.id, {
      onSuccess: () => {
        setAlert({
          open: true,
          message: 'Gift cart successfully deleted!',
          severity: 'success',
        });
      },
    });
  };

  const customersList =
    customers?.results?.map((customer) => ({
      label: customer.name,
      id: customer.id,
      phone: customer.phone,
      email: customer.email,
    })) || [];

  const updatePriceandValue = useChangeInvoiceGiftValuePrice(
    invoiceId,
    giftCertificate.id
  );

  const updateCustomer = useChangeInvoiceGiftCustomer(
    invoiceId,
    giftCertificate.id
  );

  const handleClick = () => {
    setOpen(!open);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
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
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <Body2
                  sx={{ fontSize: '14px', fontWeight: '600', ml: 2, mt: '2px' }}
                >
                  Gift Card{' '}
                  {giftCertificate?.isNewGiftCard && <span>(New)</span>}
                </Body2>
                <Body2
                  sx={{ fontSize: '14px', fontWeight: '500', ml: 2, mt: '2px' }}
                >
                  #{giftCertificate?.code}
                </Body2>
              </Box>
            </Box>
            {open ? (
              <TrashSvg
                fill='#808080'
                onClick={() => handleDelete()}
                sx={{
                  width: '20px',
                  height: '20px',
                }}
              />
            ) : (
              <Typography
                fontSize={14}
                fontWeight={500}
                color='#101010'
              ></Typography>
            )}
          </Box>
        </ListItemButton>
        <Collapse in={open} timeout='auto' unmountOnExit>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
              mt: 2,
              pl: 3,
            }}
          >
            <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                <Body2 sx={{ fontSize: '12px', color: '#808080', mr: 1 }}>
                  Price
                </Body2>
                <Input
                  type='number'
                  inputProps={{
                    min: 0,
                  }}
                  sx={{
                    width: '80px',
                    textAlign: 'center',

                    input: {
                      width: '80px',
                      textAlign: 'center',
                    },
                  }}
                  value={price}
                  onChange={(e) => {
                    setPrice(e.target.value);
                    updatePriceandValue.mutate({
                      price: e.target.value,
                      value: value ? value : 0,
                    });
                  }}
                />
              </Box>
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                <Body2 sx={{ fontSize: '12px', color: '#808080', mr: 1 }}>
                  Value
                </Body2>
                <Input
                  type='number'
                  inputProps={{
                    min: 0,
                  }}
                  sx={{
                    width: '80px',
                    textAlign: 'center',

                    input: {
                      width: '80px',
                      textAlign: 'center',
                    },
                  }}
                  value={value}
                  onChange={(e) => {
                    setValue(e.target.value);
                    updatePriceandValue.mutate({
                      value: e.target.value,
                      price: price ? price : 0,
                    });
                  }}
                />
              </Box>
            </Box>

            <Box sx={{ display: 'flex', gap: 1, mb: 2, alignItems: 'center' }}>
              <Body2 sx={{ fontSize: '12px', color: '#808080' }}>
                customer
              </Body2>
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
                    customersList.find(
                      (customer) =>
                        customer.id === giftCertificate?.customer?.id
                    )?.label
                  }
                  options={customersList}
                  sx={{}}
                  onChange={(event, newValue) => {
                    if (newValue) {
                      setCustomer(newValue.id);
                      updateCustomer.mutate(newValue.id);
                    }
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      placeholder='customer'
                      variant='standard'
                    />
                  )}
                />
              )}
            </Box>
          </Box>
        </Collapse>
      </List>
    </Box>
  );
};

export default GiftCertificate;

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
