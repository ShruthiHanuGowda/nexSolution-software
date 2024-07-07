import { useLocation, useNavigate } from 'react-router-dom';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { SideBar } from '@flyksoft/modules/Components/SideBar/SideBar';
import { ROUTES } from '@flyksoft/routes/router';

export const ReportSideBar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const SideBarItem = [
    {
      title: 'Sale',
      url: 'ROUTES.SETTING_BUSSINES_DETAILS.main.href',
      disabled: true,
    },
    {
      title: 'Sales report',
      url: ROUTES.REPORTS_SALES_REPORT.main.href,
      disabled: false,
    },
    {
      title: 'Service Sales',
      url: ROUTES.REPORTS_SERVICE_SALES.main.href,
      disabled: false,
    },
    {
      title: 'Product Sales',
      url: ROUTES.REPORTS_PRODUCT_SALES.main.href,
      disabled: false,
    },
    {
      title: 'Sales Forecast Report',
      url: ROUTES.REPORTS_SALES_FORCAST_REPORT.main.href,
      disabled: false,
    },
    {
      title: 'Employee',
      url: 'ROUTES.SETTING_BRANCHES.main.href',
      disabled: true,
    },
    {
      title: 'Employee Sales Report',
      url: ROUTES.REPORTS_EMPLOYEE_SALES_REPORT.main.href,
      disabled: false,
    },
    {
      title: 'Booking & Rebooking Report',
      url: ROUTES.REPORTS_BOOKING_REBOOKING_REPORT.main.href,
      disabled: false,
    },
    {
      title: 'Days Off',
      url: ROUTES.REPORTS_DAYS_OFF.main.href,
      disabled: false,
    },
    {
      title: 'Gift card',
      url: ROUTES.SETTING_TODO_LIST.main.href,
      disabled: true,
    },
    {
      title: 'Gift Cards Sales',
      url: ROUTES.REPORTS_GIFT_CARD_SALES.main.href,
      disabled: false,
    },
    {
      title: 'Gift Cards Usage',
      url: ROUTES.REPORTS_GIFT_CARD_USAGE.main.href,
      disabled: false,
    },
    {
      title: 'Membership',
      url: ROUTES.SETTING_ADVANCED_SETTING.main.href,
      disabled: true,
    },
    {
      title: 'Memberships Sales',
      url: ROUTES.REPORTS_MEMBERSHIP_SALES.main.href,
      disabled: false,
    },
    {
      title: 'Memberships Cancellation',
      url: ROUTES.REPORTS_MEMBERSHIP_CANCELLATION.main.href,
      disabled: false,
    },
    {
      title: 'Package',
      url: ROUTES.SETTING_ADVANCED_SETTING.main.href,
      disabled: true,
    },
    {
      title: 'Packages Summery',
      url: ROUTES.REPORTS_PACKAGE_SUMMARY.main.href,
      disabled: false,
    },
    {
      title: 'Packages Sales',
      url: ROUTES.REPORTS_PACKAGE_SALES.main.href,
      disabled: false,
    },
    {
      title: 'Payment',
      url: ROUTES.REPORTS_MANUAL_PACKAGE_SALES.main.href,
      disabled: true,
    },
    {
      title: 'Payment Summery',
      url: ROUTES.REPORTS_PAYMENT_SUMMARY.main.href,
      disabled: false,
    },
    {
      title: 'Payment Details',
      url: ROUTES.REPORTS_PAYMENT_DETAILS.main.href,
      disabled: false,
    },
    {
      title: 'Refund',
      url: ROUTES.REPORTS_REFUND.main.href,
      disabled: false,
    },
    {
      title: 'Inventory',
      url: ROUTES.REPORTS_MANUAL_PACKAGE_SALES.main.href,
      disabled: true,
    },
    {
      title: 'Product Inventory',
      url: ROUTES.REPORTS_PRODUCT_INVENTORY.main.href,
      disabled: false,
    },
    {
      title: 'Backbar Report',
      url: ROUTES.REPORTS_BACKBAR_REPORT.main.href,
      disabled: false,
    },
    {
      title: 'Business',
      url: ROUTES.REPORTS_MANUAL_PACKAGE_SALES.main.href,
      disabled: true,
    },
    {
      title: 'Cashflow',
      url: ROUTES.REPORTS_CASH_FLOW.main.href,
      disabled: false,
    },
    {
      title: 'Business Intelligence: Appointments',
      url: ROUTES.REPORTS_BUSINESS_INTELIGENCE.main.href,
      disabled: false,
    },
    {
      title: 'Business Intelligence: Sales',
      url: ROUTES.REPORTS_BUSINESS_INTELIGENCE_SALES.main.href,
      disabled: false,
    },
    {
      title: 'Business Intelligence: Forecast',
      url: ROUTES.REPORTS_BUSINESS_INTELIGENCE_FORCAST.main.href,
      disabled: false,
    },
    {
      title: 'Customer Retention',
      url: ROUTES.REPORTS_CUSTOMER_RETENTION.main.href,
      disabled: false,
    },
    {
      title: 'Appointment Cancellations',
      url: ROUTES.REPORTS_APPOINTMENT_CANCELLATION.main.href,
      disabled: false,
    },
  ];

  const isActive = (path) => {
    return location.pathname.includes(path);
  };

  return (
    <SideBar noBorder={true}>
      <Grid container p={2} direction='column'>
        {SideBarItem.map((item) => {
          return (
            <Body2
              fontWeight={isActive(item.url) ? 600 : 500}
              fontSize={14}
              sx={{
                color:
                  isActive(item.url) || !item.disabled ? '#101010' : '#808080',
                cursor: 'pointer',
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
