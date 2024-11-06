import { useLocation, useNavigate } from 'react-router-dom';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { SideBar } from '@flyksoft/modules/Components/SideBar/SideBar';
import { ROUTES } from '@flyksoft/routes/router';

export const MessageSettingSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const SideBarItem = [
    {
      title: 'Appointment Booked',
      url: ROUTES.SETTING_MESSAGE_SETTING_APPOINTMENT_BOOKING.main.href,
    },
    {
      title: 'Schedule & Reschedule',
      url: ROUTES.SETTING_MESSAGE_SETTING_SCHEDULE_RESCHEDULE.main.href,
    },
    {
      title: 'Appointment Cancelled',
      url: ROUTES.SETTING_MESSAGE_SETTING_APPOINTMENT_CANCELLED.main.href,
    },
    {
      title: 'Form Submitted',
      url: ROUTES.SETTING_MESSAGE_SETTING_FORM_SUBMITTED.main.href,
    },
    {
      title: 'Waitlist Entries',
      url: ROUTES.SETTING_MESSAGE_SETTING_WAIT_LIST_ENTRIES.main.href,
    },
    {
      title: 'Check-In Process',
      url: ROUTES.SETTING_MESSAGE_SETTING_CHECK_IN_PROCESS.main.href,
    },
    {
      title: 'Sale Closed',
      url: ROUTES.SETTING_MESSAGE_SETTING_SALE_CLOSED.main.href,
    },
    {
      title: 'Gift Cards',
      url: ROUTES.SETTING_MESSAGE_SETTING_GIFT_CARDS.main.href,
    },
    {
      title: 'Memberships',
      url: ROUTES.SETTING_MESSAGE_SETTING_MEMBERSHIPS.main.href,
    },
    {
      title: 'Advanced Settings',
      url: ROUTES.SETTING_MESSAGE_ADVANCED_SETTINGS.main.href,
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
                color: isActive() ? '#101010' : '#808080',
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
