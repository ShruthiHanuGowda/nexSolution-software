import { Grid } from '@flyksoft/design/components/importer';
import {
  Body2,
  Body1,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  CalendarCheckSvg,
  WrenchSvg,
  IdentificationSvg,
  CardHolderSvg,
  PaperPlaneSvg,
  GlobeSvg,
  WalletSvg,
  MoneySvg,
  ClipBoardSvg,
  ModalSvg,
  GiftSvg,
  StackSvg,
  TagSvg,
  SelectionBackgroundSvg,
} from '@flyksoft/icons/svg/common';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@flyksoft/routes/router';

export const SettingHome = () => {
  const navigate = useNavigate();
  const settingList = [
    {
      icon: <WrenchSvg style={{ width: 40, height: 40, marginTop: '2rem' }} />,
      title: 'Business Setup',
      sub: 'Business details, Branches, Phone numbers, and more',
      onClick: () => {
        navigate(ROUTES.SETTING_BUSSINES_DETAILS.main.href);
      },
    },
    {
      icon: (
        <CalendarCheckSvg
          style={{ width: 40, height: 40, marginTop: '2rem' }}
        />
      ),
      title: 'Calendar & Appointments',
      sub: 'Calendar preferences, and appointment setting',
      onClick: () => {
        navigate(ROUTES.SETTING_CALENDAR_APPOINTMENT_DISPLAY_PREFERENCES.main.href);
      },
    },
    {
      icon: (
        <IdentificationSvg
          style={{ width: 40, height: 40, marginTop: '2rem' }}
        />
      ),
      title: 'Time Clock',
      sub: 'Time clock',
      onClick: () => {
        navigate(ROUTES.SETTING_TIME_CLOCK_HOME.main.href);
      },
    },
    {
      icon: (
        <CardHolderSvg style={{ width: 40, height: 40, marginTop: '2rem' }} />
      ),
      title: 'Payments & Checkouts',
      sub: 'Payments account, and checkout settings',
      onClick: () => {
        navigate(ROUTES.SETTING_PAYMENT_CHECKOUT_RECEIPT_SETTING.main.href);
      },
    },
    {
      icon: (
        <PaperPlaneSvg style={{ width: 40, height: 40, marginTop: '2rem' }} />
      ),
      title: 'Marketing',
      sub: 'Email marketing, Photos, Integrations',
      onClick: () => {
        navigate(ROUTES.SETTING_MARKETING_HOME.main.href);
      },
    },
    {
      icon: <GlobeSvg style={{ width: 40, height: 40, marginTop: '2rem' }} />,
      title: 'Online Booking',
      sub: 'Online booking preferences, website integration, and more',
      onClick: () => {
        navigate(ROUTES.SETTING_ONLINE_BOOKING_SETUPINTEGRATION.main.href);
      },
    },
    {
      icon: <WalletSvg style={{ width: 40, height: 40, marginTop: '2rem' }} />,
      title: 'Cash Drawer',
      sub: 'Cash Drawer',
      onClick: () => {
        navigate(ROUTES.SETTING_CASH_DRAWER_HOME.main.href);
      },
    },
    {
      icon: <MoneySvg style={{ width: 40, height: 40, marginTop: '2rem' }} />,
      title: 'Payroll',
      sub: 'Payroll',
      onClick: () => {
        navigate(ROUTES.SETTING_PAYROLL_HOME.main.href);
      },
    },
    {
      icon: (
        <ClipBoardSvg style={{ width: 40, height: 40, marginTop: '2rem' }} />
      ),
      title: 'Form Templates',
      sub: 'Create custom forms to gather important customer information',
      onClick: () => navigate(ROUTES.SETTING_FORM_TEMPLATE.main.href),
    },
    {
      icon: <ModalSvg style={{ width: 40, height: 40, marginTop: '2rem' }} />,
      title: 'Membership Setup',
      sub: 'Configure membership plans, pricing, and member perks',
      onClick: () => navigate(ROUTES.SETTING_MEMBERSHIP_HOME.main.href),
    },
    {
      icon: <GiftSvg style={{ width: 40, height: 40, marginTop: '2rem' }} />,
      title: 'Gift Cards',
      sub: 'Configure online gift cards, design templates, and more',
      onClick: () => navigate(ROUTES.SETTING_GIFT_CARD_SCREEN_GIFTCARDS.main.href),
    },
    {
      icon: <StackSvg style={{ width: 40, height: 40, marginTop: '2rem' }} />,
      title: 'Package Setup',
      sub: 'Create service bundles, customize pricing, and more',
      onClick: () => navigate(ROUTES.SETTING_PACKAGE_SETUP.main.href),
    },
    {
      icon: <TagSvg style={{ width: 40, height: 40, marginTop: '2rem' }} />,
      title: 'Discount',
      sub: 'Discount, Daily deals',
      onClick: () => navigate(ROUTES.SETTING_DISCOUNT_TABLE.main.href),
    },
    {
      icon: (
        <SelectionBackgroundSvg
          style={{ width: 40, height: 40, marginTop: '2rem' }}
        />
      ),
      title: 'Resources',
      sub: 'Rooms, Equipment, and other types of limited resources',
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
