import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { ROUTES } from '@flyksoft/routes/router';

import BusinessSetupIcon from '../../../../../../../../public/BusinessSetupIcon.jpg';
import CalendarIcon from '../../../../../../../../public/CalendarIcon.jpg';
import CashDrawerIcon from '../../../../../../../../public/CashDrawerIcon.jpg';
import ClockIcon from '../../../../../../../../public/ClockIcon.jpg';
import DiscountIcon from '../../../../../../../../public/DiscountIcon.jpg';
import FormTemplateIcon from '../../../../../../../../public/FormTemplateIcon.jpg';
import GiftIcon from '../../../../../../../../public/GiftIcon.jpg';
import MarketingIcon from '../../../../../../../../public/MarketingIcon.jpg';
import MemberShipSetupIcon from '../../../../../../../../public/MemberShiptSetupIcon.jpg';
import MessageSettingIcon from '../../../../../../../../public/MessageSettingIcon.jpg';
import OnlineBookingIcon from '../../../../../../../../public/OnlineBookingIcon.jpg';
import PackageSetupIcon from '../../../../../../../../public/PackageSetupIcon.jpg';
import PaymentIcon from '../../../../../../../../public/PaymentIcon.jpg';
import PayrollIcon from '../../../../../../../../public/PayrollIcon.jpg';
import ResourceIcon from '../../../../../../../../public/ResourcesIcon.jpg';

const SettingHome = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const settingList = [
    {
      icon: (
        <img
          src={BusinessSetupIcon}
          alt='business setup'
          width={40}
          height={40}
          loading='lazy'
        />
      ),
      title: t('Business Setup'),
      sub: t('Business details, Branches, Phone numbers, and more'),
      onClick: () => {
        navigate(ROUTES.SETTING_BUSSINES_DETAILS.main.href);
      },
    },
    {
      icon: (
        <img
          src={CalendarIcon}
          alt='calendar icon'
          width={40}
          height={40}
          loading='lazy'
        />
      ),
      title: t('Calendar & Appointments'),
      sub: t('Calendar preferences, and appointment setting'),
      onClick: () => {
        navigate(
          ROUTES.SETTING_CALENDAR_APPOINTMENT_DISPLAY_PREFERENCES.main.href
        );
      },
    },
    {
      icon: (
        <img
          src={ClockIcon}
          alt='clock icon'
          width={40}
          height={40}
          loading='lazy'
        />
      ),
      title: t('Time Clock'),
      sub: t('Time clock'),
      onClick: () => {
        navigate(ROUTES.SETTING_TIME_CLOCK_HOME.main.href);
      },
    },
    {
      icon: (
        <img
          src={PaymentIcon}
          alt='payment icon'
          width={40}
          height={40}
          loading='lazy'
        />
      ),
      title: t('Payments & Checkouts'),
      sub: t('Payments account, and checkout settings'),
      onClick: () => {
        navigate(ROUTES.SETTING_PAYMENT_CHECKOUT_RECEIPT_SETTING.main.href);
      },
    },
    {
      icon: (
        <img
          src={MarketingIcon}
          alt='marketing icon'
          width={40}
          height={40}
          loading='lazy'
        />
      ),
      title: t('Marketing'),
      sub: t('Email marketing, Photos, Integrations'),
      onClick: () => {
        navigate(ROUTES.SETTING_MARKETING_HOME.main.href);
      },
    },
    {
      icon: (
        <img
          src={OnlineBookingIcon}
          alt='online booking icon'
          width={40}
          height={40}
          loading='lazy'
        />
      ),
      title: t('Online Booking'),
      sub: t('Online booking preferences, website integration, and more'),
      onClick: () => {
        navigate(ROUTES.SETTING_ONLINE_BOOKING_SETUPINTEGRATION.main.href);
      },
    },
    {
      icon: (
        <img
          src={MessageSettingIcon}
          alt='message setting icon'
          width={40}
          height={40}
          loading='lazy'
        />
      ),
      title: t('Message Setting'),
      sub: t('Appointment booked, Appointment canceled, and more'),
      onClick: () => {
        navigate(ROUTES.SETTING_MESSAGE_SETTING_APPOINTMENT_BOOKING.main.href);
      },
    },
    {
      icon: (
        <img
          src={CashDrawerIcon}
          alt='cashdrawer icon'
          width={40}
          height={40}
          loading='lazy'
        />
      ),
      title: t('Cash Drawer'),
      sub: t('Cash Drawer'),
      onClick: () => {
        navigate(ROUTES.SETTING_CASH_DRAWER_HOME.main.href);
      },
    },
    {
      icon: (
        <img
          src={PayrollIcon}
          alt='payroll icon'
          width={40}
          height={40}
          loading='lazy'
        />
      ),
      title: t('Payroll'),
      sub: t('Payroll'),
      onClick: () => {
        navigate(ROUTES.SETTING_PAYROLL_HOME.main.href);
      },
    },
    {
      icon: (
        <img
          src={FormTemplateIcon}
          alt='formtemplate icon'
          width={40}
          height={40}
          loading='lazy'
        />
      ),
      title: t('Form Templates'),
      sub: t('Create custom forms to gather important customer information'),
      onClick: () => navigate(ROUTES.SETTING_FORM_TEMPLATE.main.href),
    },
    {
      icon: (
        <img
          src={MemberShipSetupIcon}
          alt='membership icon'
          width={40}
          height={40}
          loading='lazy'
        />
      ),
      title: t('Membership Setup'),
      sub: t('Configure membership plans, pricing, and member perks'),
      onClick: () => navigate(ROUTES.SETTING_MEMBERSHIP_HOME.main.href),
    },
    {
      icon: (
        <img
          src={GiftIcon}
          alt='gift icon'
          width={40}
          height={40}
          loading='lazy'
        />
      ),
      title: t('Gift Cards'),
      sub: t('Configure online gift cards, design templates, and more'),
      onClick: () =>
        navigate(ROUTES.SETTING_GIFT_CARD_SCREEN_GIFTCARDS.main.href),
    },
    {
      icon: (
        <img
          src={PackageSetupIcon}
          alt='payroll icon'
          width={40}
          height={40}
          loading='lazy'
        />
      ),
      title: t('Package Setup'),
      sub: t('Create service bundles, customize pricing, and more'),
      onClick: () => navigate(ROUTES.SETTING_PACKAGE_SETUP.main.href),
    },
    {
      icon: (
        <img
          src={DiscountIcon}
          alt='discount icon'
          width={40}
          height={40}
          loading='lazy'
        />
      ),
      title: t('Discount'),
      sub: t('Discount, Daily deals'),
      onClick: () => navigate(ROUTES.SETTING_DISCOUNT_TABLE.main.href),
    },
    {
      icon: (
        <img
          src={ResourceIcon}
          alt='resource icon'
          width={40}
          height={40}
          loading='lazy'
        />
      ),
      title: t('Resources'),
      sub: t('Rooms, Equipment, and other types of limited resources'),
      onClick: () => navigate(ROUTES.SETTING_RESOURCES_HOME.main.href),
    },
  ];
  return (
    <Grid
      container
      sx={{ backgroundColor: (theme: any) => theme.palette.grey[100] }}
      gap={4}
      justifyContent='center'
    >
      {settingList.map((settingItem) => {
        return (
          <Grid
          key={settingItem.title}
            sx={{
              borderRadius: (theme: any) => theme.spacing(2.5),
              backgroundColor: (theme: any) => theme.palette.background.paper,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              flexDirection: 'column',
              minWidth: '350px',
              minHeight: '250px',
              cursor: 'pointer',
            }}
            p={2}
            mt={2}
            onClick={settingItem.onClick}
          >
            {settingItem.icon}
            <Body1 mb={2} fontSize={20} fontWeight={500} mt={2}>
              {settingItem.title}
            </Body1>
            <Body2
              fontSize={14}
              fontWeight={500}
              sx={{
                color: '#808080',
                maxWidth: '250px',
                textAlign: 'center',
                marginBottom: '2rem',
              }}
            >
              {settingItem.sub}
            </Body2>
          </Grid>
        );
      })}
    </Grid>
  );
};
export default SettingHome;