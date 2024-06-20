import { useState } from 'react';
import ExpandLess from '@mui/icons-material/ExpandLess';
import {
  Box,
  Collapse,
  Divider,
  List,
  ListItemButton,
  Typography,
} from '@mui/material';
import { useDeleteInvoiceItem } from 'apis/Invoice/invoiceApi';
import { useSetAtom } from 'jotai';

import { Body2 } from '@flyksoft/design/components';
import { ArrowRight, TrashSvg } from '@flyksoft/icons/svg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

const PackageCheckoutComponent = ({ packageItem, invoiceId }) => {
  const [open, setOpen] = useState(false);
  const setAlert = useSetAtom(alertAtom);

  const deleteInvoiceService = useDeleteInvoiceItem(invoiceId, 'package');

  const handleDelete = () => {
    deleteInvoiceService.mutate(packageItem?.id, {
      onSuccess: () => {
        setAlert({
          open: true,
          message: 'Package successfully deleted!',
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
                {packageItem?.package?.name}
              </Body2>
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
              <Typography fontSize={14} fontWeight={500} color='#101010'>
                AED {packageItem.discountedPrice}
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
                  AED {packageItem.discountedPrice}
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
          {packageItem?.employee?.firstName} {packageItem?.employee?.lastName}
        </Typography>
      </Box>
      <Divider />
    </Box>
  );
};
export default PackageCheckoutComponent;
