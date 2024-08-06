import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';

import { Body2, Box, IconButton } from '@flyksoft/design';
import { FAQSvg } from '@flyksoft/icons/svg/common/FAQSvg';
import { LogoutSvg } from '@flyksoft/icons/svg/common/LogoutSvg';
import { ProfileSvg } from '@flyksoft/icons/svg/common/ProfileSvg';
import { SettingSvg } from '@flyksoft/icons/svg/common/SettingSvg';
import { SubscriptionSvg } from '@flyksoft/icons/svg/common/SubscriptionSvg';
import { ROUTES } from '@flyksoft/routes/router';

import HeaderAvatarImg from '../../../../../../../../public/headerAvatarImg.jpg';
export const HeaderAvatar = () => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const navigate = useNavigate();
  const { t } = useTranslation();
  return (
    <>
      <IconButton
        onClick={handleClick}
        sx={{
          border: (theme) => `1px solid ${theme.palette.grey[300]}`,
          borderRadius: '50%',
          width: '45px',
          height: '45px',
          boxShadow: (theme) => theme.shadows[10],
          backgroundColor: (theme) => theme.palette.grey[100],
          padding: '0',
        }}
      >
        <img
          src={HeaderAvatarImg}
          width={'100%'}
          height={'100%'}
          loading='lazy'
        />
      </IconButton>
      <Menu
        id='basic-menu'
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          'aria-labelledby': 'basic-button',
        }}
      >
        <MenuItem onClick={handleClose}>
          <ProfileSvg />{' '}
          <Body2
            sx={{
              color: '#808080',
            }}
            ml={1}
            onClick={() => navigate(ROUTES.USER_PROFILE_DASHBOARD.main.href)}
          >
            {' '}
            {t('User Profile')}
          </Body2>
        </MenuItem>
        <MenuItem onClick={handleClose}>
          <SettingSvg />{' '}
          <Body2
            sx={{
              color: '#808080',
            }}
            ml={1}
          >
            {' '}
            {t('Settings')}
          </Body2>
        </MenuItem>
        <Box
          my={0.3}
          mx={2}
          sx={{
            height: '.1rem',
            backgroundColor: '#E0E0E0',
            width: '80%',
          }}
        ></Box>
        <MenuItem onClick={handleClose}>
          <SubscriptionSvg />
          <Body2
            sx={{
              color: '#808080',
            }}
            ml={1}
          >
            {t('Subscription')}
          </Body2>{' '}
        </MenuItem>
        <Box
          my={0.3}
          mx={2}
          sx={{
            height: '.1rem',
            backgroundColor: '#E0E0E0',
            width: '80%',
          }}
        ></Box>
        <MenuItem onClick={handleClose}>
          <FAQSvg />{' '}
          <Body2
            sx={{
              color: '#808080',
            }}
            ml={1}
          >
            {' '}
            {t('Learning Center')}
          </Body2>
        </MenuItem>
        <Box
          my={0.3}
          mx={2}
          sx={{
            height: '.1rem',
            backgroundColor: '#E0E0E0',
            width: '80%',
          }}
        ></Box>
        <MenuItem
          onClick={() => {
            localStorage.removeItem('loginData');
            window.location.href = 'en/auth/login';
            handleClose();
          }}
        >
          <LogoutSvg />{' '}
          <Body2
            sx={{
              color: '#808080',
            }}
            ml={1}
          >
            {t('Logout')}
          </Body2>
        </MenuItem>
      </Menu>
    </>
  );
};
