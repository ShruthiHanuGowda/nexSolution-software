import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAtom } from 'jotai';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { AddSvg } from '@flyksoft/icons/svg';
import { SideBar } from '@flyksoft/modules/Components/SideBar/SideBar';
import { ROUTES } from '@flyksoft/routes/router';

import {
  drawerManager,
  giftCardEditingAccess,
} from '../GiftCardManagement/partials/GiftCardsTable/GiftCardsTable';
import { NewGiftCardDrawer } from '../GiftCardManagement/partials/GiftCardsTable/partials/NewGiftCardDrawer/NewGiftCardDrawer';

export const GiftCardSidebar = () => {
  const { t } = useTranslation();
  const [newTimeDrawerOpen, setNewTimeDrawerOpen] = useAtom(drawerManager);
  const [giftCardEditing, setgiftCardEditing] = useAtom(giftCardEditingAccess);
  const location = useLocation();
  const navigate = useNavigate();
  const SideBarItem = [
    {
      title: t('Gift Cards'),
      url: ROUTES.SETTING_GIFT_CARD_SCREEN_GIFTCARDS.main.href,
    },
    {
      title: t('Online Sales'),
      url: ROUTES.SETTING_GIFT_CARD_SCREEN_ONLINESALES.main.href,
    },
    {
      title: t('Artwork'),
      url: ROUTES.SETTING_GIFT_CARD_SCREEN_ARTWORK.main.href,
    },
    {
      title: t('Preferences'),
      url: ROUTES.SETTING_GIFT_CARD_SCREEN_PREFERENCES.main.href,
    },
    {
      title: t('Promotions'),
      url: ROUTES.SETTING_GIFT_CARD_SCREEN_PROMOTION.main.href,
    },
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
        onClick={() => {
          setgiftCardEditing({ giftId: '', showModal: false });
          setNewTimeDrawerOpen(true);
        }}
      >
        {t('Add Gift Card')}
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

      <NewGiftCardDrawer
        open={newTimeDrawerOpen || giftCardEditing.showModal}
        onClose={() => {
          setNewTimeDrawerOpen(false);
          setgiftCardEditing({ ...giftCardEditing, showModal: false });
        }}
        Editing={giftCardEditing}
      />
    </SideBar>
  );
};
