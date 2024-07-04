import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Autocomplete, Box } from '@mui/material';
import { useAddInvoiceMembership } from 'apis/Invoice/invoiceApi';
import { useGetAllMemberships } from 'apis/settings/membershipApis';
import { useSetAtom } from 'jotai';

import { InputText } from '@flyksoft/design/components';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

const AddMemberships = ({ onClose, invoiceId }) => {
  const autocompleteRef = useRef();
  const { memberships } = useGetAllMemberships();
  const addInvoiceMembership = useAddInvoiceMembership(invoiceId);
  const setAlert = useSetAtom(alertAtom);

  const { t } = useTranslation();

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

  const membershipsList =
    memberships?.results.map((item) => ({
      label: item.name,
      id: item.id,
    })) || [];

  const handleAddMembership = (membershipId) => {
    addInvoiceMembership.mutate(membershipId, {
      onSuccess: () => {
        setAlert({
          open: true,
          message: 'Membership successfully deleted!',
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
        options={membershipsList}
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
          handleAddMembership(newValue?.id);
        }}
        renderInput={(params) => (
          <InputText
            {...params}
            value={packageQuery}
            onChange={(e) => setPackageQuery(e.target.value)}
            placeholder={t('Search memberships')}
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

export default AddMemberships;
