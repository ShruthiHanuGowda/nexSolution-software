import { Avatar, Typography } from '@mui/material';
import { atom, useAtom } from 'jotai';

import { Body2, Box, Divider, H5 } from '@flyksoft/design/components';
import { CloseSvg } from '@flyksoft/icons/svg';

export const finalCheckoutAtom = atom('');
export const FinalCheckoutDrawer = () => {
  const [finalCheckout, setFinalCheckout] = useAtom(finalCheckoutAtom);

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
        width: 390,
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
              setFinalCheckout('');
            }}
          />
          <H5>Appointment</H5>
        </Box>
        <Divider />
        <Box
          sx={{
            display: 'flex',
            gap: 1,
            p: 3,
          }}
        >
          <Box
            sx={{
              mr: 1,
              width: '16px',
              height: '16px',
              borderRadius: '50%',
              backgroundColor: '#D0E3DE',
              border: '1px solid #00674B',
            }}
          />
          <Typography fontSize={16} fontWeight={500}>
            Completed (Sale #5)
          </Typography>
        </Box>
        <Divider />
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            width: '100%',
            p: 3,
          }}
        >
          <Avatar
            sx={{
              width: 66,
              height: 66,
              mr: 2,
            }}
            alt='customer'
          />
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              width: '100%',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 1,
              }}
            >
              <Body2 sx={{ fontSize: '16px', fontWeight: '600' }}>Name</Body2>
            </Box>
          </Box>
        </Box>
        <Divider />

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, p: 3 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography fontSize={16} fontWeight={500}>
                Service name
              </Typography>
              <Typography fontSize={16} fontWeight={500}>
                --
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Typography fontSize={12} fontWeight={500} color='#808080'>
                with
              </Typography>
              <Typography fontSize={14} fontWeight={500}>
                employee
              </Typography>
            </Box>
          </Box>
        </Box>
        <Divider />
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography fontSize={16} fontWeight={500}>
              Subtotal
            </Typography>
            <Typography fontSize={16} fontWeight={500}>
              --
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography fontSize={14} fontWeight={600}>
              Total
            </Typography>
            <Typography fontSize={14} fontWeight={600}>
              --
            </Typography>
          </Box>
        </Box>
      </Box>
      <Divider sx={{ mt: 3 }} />
    </Box>
  );
};
