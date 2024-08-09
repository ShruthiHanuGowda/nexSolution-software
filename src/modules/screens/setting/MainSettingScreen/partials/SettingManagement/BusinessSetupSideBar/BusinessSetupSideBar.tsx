import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { SideBar } from '@flyksoft/modules/Components/SideBar/SideBar';
import { ROUTES } from '@flyksoft/routes/router';

export const BusinessSetupSideBar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const SideBarItem = [
    {
      title: t('Business Details'),
      url: ROUTES.SETTING_BUSSINES_DETAILS.main.href,
    },
    { title: t('Branches'), url: ROUTES.SETTING_BRANCHES.main.href },
    // { title: 'Phone Numbers', url: ROUTES.SETTING_PHONE_NUMBERS.main.href },
    {
      title: t('Logo & Branding'),
      url: ROUTES.SETTING_LOGO_AND_BRANDING.main.href,
    },
    { title: t('TO-DO-List'), url: ROUTES.SETTING_TODO_LIST.main.href },
    { title: t('Expenses'), url: ROUTES.SETTING_EXPENSES.main.href },
    {
      title: t('Advanced Setting'),
      url: ROUTES.SETTING_ADVANCED_SETTING.main.href,
    },
  ];

  const isActive = (path) => {
    return location.pathname.includes(path);
  };

  return (
    <SideBar >
      <Grid container p={2} direction='column' sx={{ overflowY: 'scroll', height: 'calc(100vh - 135px)' }} >
        {SideBarItem.map((item) => {
          return (
            <Body2
              key={item.url}
              fontWeight={isActive(item.url) ? 600 : 500}
              fontSize={14}
              sx={{
                color: isActive(item.url) ? '#101010' : '#808080',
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
