import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { SideBar } from '@flyksoft/modules/Components/SideBar/SideBar';
import { ROUTES } from '@flyksoft/routes/router';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';

export const ReportSideBar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const SideBarItem = [
    {
      title: t('Customer'),
      url: 'ROUTES.SETTING_BUSSINES_DETAILS.main.href',
      disabled: true,
    },
    {
      title: t('Customer Report'),
      url: ROUTES.REPORTS_CUSTOMER_REPORT.main.href,
      disabled: false,
    },
    {
      title: t('Lost Customer Report'),
      url: ROUTES.REPORTS_LOST_CUSTOMER_REPORT.main.href,
      disabled: false,
    },
    {
      title: t('New Customer Vs Returning Customer Report'),
      url: ROUTES.REPORTS_NEW_CUSTOMER.main.href,
      disabled: false,
    },
    {
      title: t('Appointment'),
      url: 'ROUTES.SETTING_BUSSINES_DETAILS.main.href',
      disabled: true,
    },
    {
      title: t('Appointment summary Report'),
      url: ROUTES.REPORTS_APPOINTMENT_SUMMARY_REPORT.main.href,
      disabled: false,
    },
    {
      title: t('Booking Percentage Report'),
      url: ROUTES.REPORTS_BOOKING_PERCENTAGE_REPORT.main.href,
      disabled: false,
    },
    {
      title: t('Cancellations & No Shows Report'),
      url: ROUTES.REPORTS_NO_SHOWS_CUSTOMER.main.href,
      disabled: false,
    },
    {
      title: t('Sale'),
      url: 'ROUTES.SETTING_BUSSINES_DETAILS.main.href',
      disabled: true,
    },
    {
      title: t('Sales report'),
      url: ROUTES.REPORTS_SALES_REPORT.main.href,
      disabled: false,
    },
    {
      title: t('Service Sales'),
      url: ROUTES.REPORTS_SERVICE_SALES.main.href,
      disabled: false,
    },
    {
      title: t('Product Sales'),
      url: ROUTES.REPORTS_PRODUCT_SALES.main.href,
      disabled: false,
    },
    {
      title: t('Sales Forecast Report'),
      url: ROUTES.REPORTS_SALES_FORCAST_REPORT.main.href,
      disabled: false,
    },
    {
      title: t('Employee'),
      url: 'ROUTES.SETTING_BRANCHES.main.href',
      disabled: true,
    },
    {
      title: t('Employee Sales Report'),
      url: ROUTES.REPORTS_EMPLOYEE_SALES_REPORT.main.href,
      disabled: false,
    },
    // {
    //   title: t('Booking & Rebooking Report'),
    //   url: ROUTES.REPORTS_BOOKING_REBOOKING_REPORT.main.href,
    //   disabled: false,
    // },
    {
      title: t('Messaging & Billing Reports'),
      url: 'ROUTES.SETTING_BUSSINES_DETAILS.main.href',
      disabled: true,
    },
    {
      title: t('Email Marketing Billing History'),
      url: ROUTES.REPORTS_EMAIL_MARKETTING_REPORT.main.href,
      disabled: false,
    },
    {
      title: t('Text Marketing Billing History'),
      url: ROUTES.REPORTS_TEXT_MARKETTING_REPORT.main.href,
      disabled: false,
    },
    {
      title: t('Inventory Sales'),
      url: 'ROUTES.SETTING_BUSSINES_DETAILS.main.href',
      disabled: true,
    },
    {
      title: t('Sales by Brand Report'),
      url: ROUTES.REPORTS_SALES_BRAND_REPORT.main.href,
      disabled: false,
    },
    {
      title: t('Sales by type Report'),
      url: ROUTES.REPORTS_SALES_TYPE_REPORT.main.href,
      disabled: false,
    },
    {
      title: t('Pending Shipment Report'),
      url: ROUTES.REPORTS_PENDING_SHIPMENT_REPORT.main.href,
      disabled: false,
    },
    {
      title: t('Combined Inventory Report'),
      url: ROUTES.REPORTS_COMBINED_INVENTORY_REPORT.main.href,
      disabled: false,
    },
    {
      title: t('Product Inventory'),
      url: ROUTES.REPORTS_PRODUCT_INVENTORY.main.href,
      disabled: false,
    },
    {
      title: t('Purchase Details Date Range'),
      url: ROUTES.PURCHASE_DETAILS_REPORT.main.href,
      disabled: false,
    },
    {
      title: t('Stock Value Report On Current Date'),
      url: ROUTES.STOCK_VALUE_REPORT.main.href,
      disabled: false,
    },
    {
      title: t('Item Purchase Details In Date Range'),
      url: ROUTES.ITEM_PURCHASE_REPORT.main.href,
      disabled: false,
    },
    {
      title: t('Backbar Report'),
      url: ROUTES.REPORTS_BACKBAR_REPORT.main.href,
      disabled: false,
    },
    {
      title: t('Days Off'),
      url: ROUTES.REPORTS_DAYS_OFF.main.href,
      disabled: false,
    },
    {
      title: t('Gift card'),
      url: ROUTES.SETTING_TODO_LIST.main.href,
      disabled: true,
    },
    {
      title: t('Gift Cards Sales'),
      url: ROUTES.REPORTS_GIFT_CARD_SALES.main.href,
      disabled: false,
    },
    {
      title: t('Gift Cards Usage'),
      url: ROUTES.REPORTS_GIFT_CARD_USAGE.main.href,
      disabled: false,
    },
    {
      title: t('Membership'),
      url: ROUTES.SETTING_ADVANCED_SETTING.main.href,
      disabled: true,
    },
    {
      title: t('Memberships Sales'),
      url: ROUTES.REPORTS_MEMBERSHIP_SALES.main.href,
      disabled: false,
    },
    {
      title: t('Memberships Cancellation'),
      url: ROUTES.REPORTS_MEMBERSHIP_CANCELLATION.main.href,
      disabled: false,
    },
    {
      title: t('Package'),
      url: ROUTES.SETTING_ADVANCED_SETTING.main.href,
      disabled: true,
    },
    {
      title: t('Packages Summary'),
      url: ROUTES.REPORTS_PACKAGE_SUMMARY.main.href,
      disabled: false,
    },
    {
      title: t('Packages Sales'),
      url: ROUTES.REPORTS_PACKAGE_SALES.main.href,
      disabled: false,
    },
    {
      title: t('Payment'),
      url: ROUTES.REPORTS_MANUAL_PACKAGE_SALES.main.href,
      disabled: true,
    },
    {
      title: t('Payment Summary'),
      url: ROUTES.REPORTS_PAYMENT_SUMMARY.main.href,
      disabled: false,
    },
    {
      title: t('Payment Details'),
      url: ROUTES.REPORTS_PAYMENT_DETAILS.main.href,
      disabled: false,
    },
    {
      title: t('Refund'),
      url: ROUTES.REPORTS_REFUND.main.href,
      disabled: false,
    },
    // {
    //   title: t('Inventory'),
    //   url: ROUTES.REPORTS_MANUAL_PACKAGE_SALES.main.href,
    //   disabled: true,
    // },
    {
      title: t('Business'),
      url: ROUTES.REPORTS_MANUAL_PACKAGE_SALES.main.href,
      disabled: true,
    },
    {
      title: t('Cashflow'),
      url: ROUTES.REPORTS_CASH_FLOW.main.href,
      disabled: false,
    },
    {
      title: t('Business Intelligence: Appointments'),
      url: ROUTES.REPORTS_BUSINESS_INTELIGENCE.main.href,
      disabled: false,
    },
    {
      title: t('Business Intelligence: Sales'),
      url: ROUTES.REPORTS_BUSINESS_INTELIGENCE_SALES.main.href,
      disabled: false,
    },
    {
      title: t('Business Intelligence: Forecast'),
      url: ROUTES.REPORTS_BUSINESS_INTELIGENCE_FORCAST.main.href,
      disabled: false,
    },
    {
      title: t('Customer Retention'),
      url: ROUTES.REPORTS_CUSTOMER_RETENTION.main.href,
      disabled: false,
    },
    {
      title: t('Appointment Cancellations'),
      url: ROUTES.REPORTS_APPOINTMENT_CANCELLATION.main.href,
      disabled: false,
    },
  ];

  const isActive = (path) => {
    return location.pathname.includes(path);
  };

  return (
    <SideBar noBorder={true}>
      <Grid container
        p={2}
        direction='row'
        sx={{
          maxHeight: 'calc(100vh - 64px)', // Adjust this as needed for the height of your page
          overflowY: 'auto', // Enables vertical scrolling
          overflowX: 'hidden',
          padding: 0,
        }}>
        {SideBarItem.map((item) => {
          return (
            <Body2
              fontWeight={isActive(item.url) ? 600 : 500}
              fontSize={14}
              sx={{
                color:
                  isActive(item.url) || !item.disabled ? '#101010' : '#808080',
                cursor: 'pointer',
                display: 'block',
                width: '100%',
              }}
              mt={3}
              onClick={() => {
                !item.disabled && navigate(item.url);
              }}
            >
              {item.title}
            </Body2>
          );
        })}
      </Grid>
    </SideBar>
  );
};
