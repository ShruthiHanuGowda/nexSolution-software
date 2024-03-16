import { Grid } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { SideBar } from '@flyksoft/modules/Components/SideBar/SideBar';
import { useLocation, useNavigate } from 'react-router-dom';
import { ROUTES } from '@flyksoft/routes/router';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { AddSvg } from '@flyksoft/icons/svg';

export const GiftCardSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const SideBarItem = [
    {
      title: 'Gift Cards',
      url: ROUTES.SETTING_GIFT_CARD_SCREEN_GIFTCARDS.main.href,
    },
    { title: 'Online Sales', url: ROUTES.SETTING_GIFT_CARD_SCREEN_ONLINESALES.main.href },
    { title: 'Artwork', url: ROUTES.SETTING_PHONE_NUMBERS.main.href },
    {
      title: 'Preferences',
      url: ROUTES.SETTING_LOGO_AND_BRANDING.main.href,
    },
    { title: 'Promotions', url: ROUTES.SETTING_TODO_LIST.main.href },
  ];

  const isActive = (path) => {
    return location.pathname.includes(path);
  };
  return (
    <SideBar>
      <Button
        sx={{
          borderRadius: (theme) => theme.spacing(1.5),
          p: 0.5,
          py: 1.2,
          mt: 2,
          fontSize: '14px !important',
        }}
        variant='contained'
        size='small'
        fullWidth
        startIcon={<AddSvg />}
        onClick={() => navigate(ROUTES.SETTING_ADD_PACKAGE_SETUP.main.href)}
      >
        Add Package
      </Button>
      <Grid container p={2} direction='column'>
        {SideBarItem.map((item) => {
          return (
            <Body2
              fontWeight={isActive(item.url) ? 600 : 500}
              fontSize={14}
              sx={{
                color: isActive ? '#101010' : '#808080',
                cursor: 'pointer',
              }}
              mt={3}
              onClick={() => navigate(item.url)}
            >
              {item.title}
            </Body2>
          );
        })}
      </Grid>
    </SideBar>
  );
};
