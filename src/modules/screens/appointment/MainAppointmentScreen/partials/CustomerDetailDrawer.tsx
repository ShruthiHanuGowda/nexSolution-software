import { useNavigate } from 'react-router-dom';
import { atom, useAtom } from 'jotai';

import { Box, Divider, H5 } from '@flyksoft/design/components';
import { CloseSvg } from '@flyksoft/icons/svg';
import { CustomerDetailsBox } from '@flyksoft/modules/screens/customer/CustomerDetailsScreen/partials';
import { ROUTES } from '@flyksoft/routes/router';

export const CustomerDetailDrawerAtom = atom('');
export const CustomerDetailDrawer = () => {
  const navigate = useNavigate();

  const [customerDetailDrawer, setCustomerDetailDrawerAtom] = useAtom(
    CustomerDetailDrawerAtom
  );

  return (
    <Box
      sx={{
        borderLeft: (theme) => `1px solid ${theme.palette.grey[400]}`,
        borderBottom: (theme) => `1px solid ${theme.palette.grey[400]}`,
        boxShadow: (theme) => theme.shadows[9],
        backgroundColor: (theme) => theme.palette.background.paper,
        height: 'calc(100vh - 120px)',
        overflow: 'auto',
        position: 'absolute',
        top: 110,
        right: 22,
        zIndex: 100,
        width: 1000,
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '0 25px 25px 0',
      }}
    >
      <Box sx={{ flex: 1 }}>
        <Box sx={{ display: 'flex', p: 3, alignItems: 'center' }}>
          <CloseSvg
            sx={{ mr: 1, width: '24px', cursor: 'pointer' }}
            onClick={() => {
              setCustomerDetailDrawerAtom('');
              navigate(ROUTES.APPOINTMENT.main.href);
            }}
          />
          <H5>Client Details</H5>
        </Box>
        <Divider />
        <CustomerDetailsBox />
      </Box>
    </Box>
  );
};
