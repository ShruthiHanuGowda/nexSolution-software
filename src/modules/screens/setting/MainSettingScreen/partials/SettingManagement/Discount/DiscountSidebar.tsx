import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { SideBar } from '@flyksoft/modules/Components/SideBar/SideBar';
import { ROUTES } from '@flyksoft/routes/router';

export const DiscountSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const SideBarItem = [
    {
      title: t('Discount'),
      url: ROUTES.SETTING_DISCOUNT_TABLE.main.href,
    },
    {
      title: t('Daily Deals'),
      url: ROUTES.SETTING_DAILY_DEALS_TABLE.main.href,
    },
    {
      title: t('Point Setting'),
      url: ROUTES.SETTING_DISCOUNT_POINT_SETTING.main.href,
    },
  ];

  const isActive = (path) => {
    return location.pathname.includes(path);
  };
  return (
    <SideBar>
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
