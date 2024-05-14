import { useEffect, useRef, useState } from 'react';
import { Autocomplete, Box } from '@mui/material';
import { useSearchPackages } from 'apis/Packages/packagesApi';

import { InputText } from '@flyksoft/design/components';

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
const AddPackage = ({ onClose }) => {
  const autocompleteRef = useRef();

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

  const { data: searchPackages } = useSearchPackages(packageQuery);

  const packageList =
    searchPackages?.results.map((item) => ({
      label: item.name,
      id: item.id,
    })) || [];

  const tempPackageList =
    PACKAGES.map((item) => ({
      label: item.name,
      id: item.id,
    })) || [];
  return (
    <Box ref={autocompleteRef}>
      <Autocomplete
        // onBlur={() => {
        //   onClose();
        // }}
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
