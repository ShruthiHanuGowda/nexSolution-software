import { useState } from 'react';
import ExpandLess from '@mui/icons-material/ExpandLess';
import {
  Autocomplete,
  Box,
  Collapse,
  Divider,
  List,
  ListItemButton,
  styled,
  Typography,
} from '@mui/material';
import { useDeleteInvoiceItem } from 'apis/Invoice/invoiceApi';
import { useSetAtom } from 'jotai';

import { Body2 } from '@flyksoft/design/components';
import { ArrowRight, TrashSvg } from '@flyksoft/icons/svg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

const MembershipCheckoutComponent = ({ membership, invoiceId }) => {
  console.log('membershipp', membership);
  const [open, setOpen] = useState(false);
  const setAlert = useSetAtom(alertAtom);

  const deleteInvoiceService = useDeleteInvoiceItem(invoiceId, 'membership');

  const handleDelete = () => {
    deleteInvoiceService.mutate(membership?.id, {
      onSuccess: () => {
        setAlert({
          open: true,
          message: 'Membership successfully deleted!',
          severity: 'success',
        });
      },
    });
  };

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
                {membership?.membership?.name}
              </Body2>
            </Box>
            {open ? (
              <TrashSvg fill='#808080' onClick={() => handleDelete()} />
            ) : (
              <Typography fontSize={14} fontWeight={500} color='#101010'>
                AED {membership.discountedPrice}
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
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                <Typography sx={{ fontSize: '12px', color: '#808080', mr: 1 }}>
                  Price
                </Typography>
                <Typography fontSize={14} fontWeight={500} color='#101010'>
                  AED {membership.discountedPrice}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Collapse>
      </List>
      <Box sx={{ display: 'flex', gap: 1, mb: 2, alignItems: 'center', pl: 8 }}>
        <Typography sx={{ fontSize: '12px', color: '#808080' }}>
          Sold by
        </Typography>
        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
          {membership?.employee?.firstName} {membership?.employee?.lastName}
        </Typography>
      </Box>
      <Divider />
    </Box>
  );
};
export default MembershipCheckoutComponent;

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
