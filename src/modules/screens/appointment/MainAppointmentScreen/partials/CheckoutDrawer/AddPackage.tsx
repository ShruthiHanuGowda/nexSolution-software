import { useEffect, useRef, useState } from 'react';
import { Autocomplete, Box } from '@mui/material';
import { useAddInvoicePackage } from 'apis/Invoice/invoiceApi';
import { usePackages } from 'apis/Packages/packagesApi';
import { useSetAtom } from 'jotai';

import { InputText } from '@flyksoft/design/components';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

const PACKAGES = [
  {
    id: 1,
    name: 'Package1',
    price: 100,
  },
  {
    id: 2,
    name: 'Package2',
    price: 200,
  },
  {
    id: 3,
    name: 'Package3',
    price: 50,
  },
  {
    id: 4,
    name: 'Package4',
    price: 80,
  },
];
const AddPackage = ({ onClose, invoiceId }) => {
  const autocompleteRef = useRef();
  const setAlert = useSetAtom(alertAtom);

  const { data: packages } = usePackages();
  const updateInvoicePackage = useAddInvoicePackage(invoiceId);
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        autocompleteRef.current &&
        !autocompleteRef.current.contains(event.target)
      ) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onclose]);

  const [packageQuery, setPackageQuery] = useState('');

  // const { data: searchPackages } = useSearchPackages(packageQuery);

  // const packageList =
  //   searchPackages?.results?.map((item) => ({
  //     label: item.name,
  //     id: item.id,
  //   })) || [];

  const tempPackageList =
    packages?.results?.map((item) => ({
      label: item.name,
      id: item.id,
    })) || [];

  const handleAddPackage = (packageId) => {
    updateInvoicePackage.mutate(packageId, {
      onSuccess: () => {
        setAlert({
          open: true,
          message: 'Service successfully added!',
          severity: 'success',
        });
        onClose();
      },
    });
  };

  return (
    <Box ref={autocompleteRef}>
      <Autocomplete
        disablePortal
        id='combo-box-demo'
        options={tempPackageList}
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
        onChange={(event, newValue) => {
          if (newValue) {
            handleAddPackage(newValue.id);
            // setShowAutocomplete(false);
            // addService(newValue);
          }
        }}
        renderInput={(params) => (
          <InputText
            {...params}
            value={packageQuery}
            onChange={(e) => setPackageQuery(e.target.value)}
            placeholder='Search package...'
            sx={{
              '& .MuiAutocomplete-endAdornment': {
                display: 'none',
              },
            }}
          />
        )}
      />
    </Box>
  );
};

export default AddPackage;
