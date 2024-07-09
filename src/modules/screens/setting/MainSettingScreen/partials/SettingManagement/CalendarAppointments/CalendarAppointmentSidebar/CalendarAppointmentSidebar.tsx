import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { SideBar } from '@flyksoft/modules/Components/SideBar/SideBar';
import { ROUTES } from '@flyksoft/routes/router';

export const CalendarAppointmentSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const SideBarItem = [
    {
      title: t('Display Preferences'),
      url: ROUTES.SETTING_CALENDAR_APPOINTMENT_DISPLAY_PREFERENCES.main.href,
    },
    {
      title: t('Scheduling Options'),
      url: ROUTES.SETTING_CALENDAR_APPOINTMENT_SCHEDULING_OPTIONS.main.href,
    },
    {
      title: t('Cancellations'),
      url: ROUTES.SETTING_CALENDAR_APPOINTMENT_CANCELLATIONS.main.href,
    },
    {
      title: t('Quick Tools'),
      url: ROUTES.SETTING_CALENDAR_APPOINTMENT_QUICK_TOOLS.main.href,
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
