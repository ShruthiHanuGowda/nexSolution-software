import { Box, Menu, MenuItem, Typography } from '@mui/material';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AddSquare } from '@flyksoft/icons/svg';

import AddGiftCard from './AddGiftCard';
import AddMemberships from './AddMemberships';
import AddPackage from './AddPackage';

const MoreCheckout = ({ invoiceId }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [showAddGift, setShowAddGift] = useState(false);
  const [showAddPackage, setShowAddPackage] = useState(false);
  const [showAddMemberships, setShowAddMemberships] = useState(false);

  const { t } = useTranslation();

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      {showAddGift ? (
        <AddGiftCard
          onClose={() => {
            setAnchorEl(null);
            setShowAddGift(false);
          }}
          invoiceId={invoiceId}
        />
      ) : showAddPackage ? (
        <AddPackage
          invoiceId={invoiceId}
          onClose={() => {
            setAnchorEl(null);
            setShowAddPackage(false);
          }}
        />
      ) : showAddMemberships ? (
        <AddMemberships
          onClose={() => {
            setAnchorEl(null);
            setShowAddMemberships(false);
          }}
          invoiceId={invoiceId}
        />
      ) : (
        <Box
          sx={{ display: 'flex', alignItems: 'center', mt: 1, pl: 3, pt: 1 }}
        >
          <Box display='flex' style={{ marginBottom: "25px" }} flexDirection='row' onClick={handleClick}>
            <AddSquare style={{ cursor: 'pointer', width: '14px' }} />{' '}
            <Typography
              alignItems='center'
              justifyContent='center'
              display='flex'
              sx={{
                ml: 1,
                fontSize: '14px',
                fontWeight: 500,
                color: (theme: any) => theme.palette.primary.main,
                cursor: 'pointer',
              }}
            >
              {t('More')}
            </Typography>
          </Box>
          <Menu
            anchorEl={anchorEl}
            keepMounted
            open={Boolean(anchorEl)}
            onClose={handleClose}
          >
            <MenuItem onClick={() => { }}>
              <Box
                display='flex'
                flexDirection='row'
                onClick={() => setShowAddGift(true)}
              >
                <AddSquare style={{ cursor: 'pointer', width: '14px' }} />{' '}
                <Typography
                  alignItems='center'
                  justifyContent='center'
                  display='flex'
                  sx={{
                    ml: 1,
                    fontSize: '14px',
                    fontWeight: 500,
                    color: (theme: any) => theme.palette.primary.main,
                    cursor: 'pointer',
                  }}
                >
                  {t('Add gift card')}
                </Typography>
              </Box>
            </MenuItem>
            <MenuItem onClick={() => { }}>
              <Box
                display='flex'
                flexDirection='row'
                onClick={() => setShowAddPackage(true)}
              >
                <AddSquare style={{ cursor: 'pointer', width: '14px' }} />
                <Typography
                  alignItems='center'
                  justifyContent='center'
                  display='flex'
                  sx={{
                    ml: 1,
                    fontSize: '14px',
                    fontWeight: 500,
                    color: (theme: any) => theme.palette.primary.main,
                    cursor: 'pointer',
                  }}
                >
                  {t('Add package')}
                </Typography>
              </Box>
            </MenuItem>
            <MenuItem onClick={() => { }}>
              <Box
                display='flex'
                flexDirection='row'
                onClick={() => setShowAddMemberships(true)}
              >
                <AddSquare style={{ cursor: 'pointer', width: '14px' }} />
                <Typography
                  alignItems='center'
                  justifyContent='center'
                  display='flex'
                  sx={{
                    ml: 1,
                    fontSize: '14px',
                    fontWeight: 500,
                    color: (theme: any) => theme.palette.primary.main,
                    cursor: 'pointer',
                  }}
                >
                  {t('Add memberships')}
                </Typography>
              </Box>
            </MenuItem>
          </Menu>
        </Box>
      )}
    </>
  );
};

export default MoreCheckout;
