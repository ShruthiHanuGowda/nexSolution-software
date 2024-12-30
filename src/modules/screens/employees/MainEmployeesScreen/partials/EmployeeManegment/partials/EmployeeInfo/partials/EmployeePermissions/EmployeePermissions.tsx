import { Box } from '@flyksoft/design';
import { Skeleton } from '@mui/material';
import {
  useGetEmployeePermissions,
} from 'apis/Employee/EmployeeApis';
import { atom, useAtom } from 'jotai';
import { useEffect } from 'react';
import { useParams } from 'react-router';
import {
  PermissionClient,
  PermissionProducts,
  PermissionReports,
  PermissionSales,
  PermissionsCalender,
  PermissionsEmployee,
  PermissionSetting,
  PermissionsService
} from './partials';

export const employeePermissionsAtom = atom({
  // editCampaigns: false,
  // sendCampaigns: false,
  // viewPayrollScreen: false,
  // managePayrollAdjustments: false,
  // processPayrollRuns: false,
  bookAndChangeOwnAppointments: false,
  bookAndOtherPeoplesAppointments: false,
  changeStatusOfAppointments: false,
  createAndChangeOwnTimeBlocks: false,
  createAndChangePeoplesTimeBlocks: false,
  manageWaitlist: false,
  viewOtherPeoplesCalendar: false,
  // manageCashDrawer: false,
  accessContactDetails: false,
  viewClientLastNames: false,
  // manageFormTemplates: false,
  // viewAllFormSubmissions: false,
  // viewIndividualFormSubmissions: false,
  // manageGiftCards: false,
  // manageMembershipSetups: false,
  // manageMemberships: false,
  sendMessages: false,
  viewAllConversations: false,
  viewIndividualConversations: false,
  manageProducts: false,
  managePurchaseOrders: false,
  // manageResources: false,
  // viewResourcesOnCalendar: false,
  refundPayments: false,
  editInvoice: false,
  sellNonRetailProducts: false,
  startCheckoutAndModifySales: false,
  viewAllSales: false,
  viewIndividualSales: false,
  viewListOfOwnSales: false,
  // manageTimeCards: false,
  // viewTimeClockScrean: false,
  changeOwnServiceAssignments: false,
  changeOwnWorkSchedule: false,
  viewOwnDailyOrWeeklyTotals: false,
  manageEmployees: false,
  manageServiceSettings: false,
  managePaymentsAccounts: false,
  // managePackagesSetups: false,
  // managePackages: false,
  businessDetails: false,
  calendarAppointment: false,
  timeClock: false,
  paymentCheckout: false,
  marketing: false,
  onlineBooking: false,
  messageSetting: false,
  cashDrawer: false,
  payroll: false,
  formTemplate: false,
  membership: false,
  giftCard: false,
  packageSetup: false,
  discount: false,
  resources: false,
  createEmployee: false,
  editEmployee: false,
  deleteEmployee: false,
  locationAccess: false,
  notificationAccess: false,
  permissionAccess: false,
  serviceAccess: false,
  workhourAccess: false,
  compensationAccess: false,
  createService: false,
  editService: false,
  deleteService: false,
  locationAccessService: false,
  employeeAccessService: false,
  resourceAccessService: false,
  customAccessService: false,
  onlineAccessService: false,
  salesReport: false,
  serviceSales: false,
  productSales: false,
  salesForecast: false,
  employeeSales: false,
  bookingRebooking: false,
  daysOff: false,
  giftCardSale: false,
  giftCardUsage: false,
  membershipSale: false,
  membershipCancellation: false,
  packageSummary: false,
  packagesSale: false,
  paymentSummary: false,
  paymentDetail: false,
  refund: false,
  productInventory: false,
  purchaseDetailDate: false,
  stockValue: false,
  itemPurchaseDetail: false,
  backbar: false,
  cashflow: false,
  businessIntelligenceAppointment: false,
  businessIntelligenceForecast: false,
  customerRetention: false,
  appointmentCancellation: false,
});

type permType = {
  calendar: {
    changeStatusOfAppointments: boolean;
    bookAndChangeOwnAppointments: boolean;
    viewOtherPeoplesCalendar: boolean;
    bookAndOtherPeoplesAppointments: boolean;
    createAndChangeOwnTimeBlocks: boolean;
    createAndChangePeoplesTimeBlocks: boolean;
    manageWaitlist: boolean;
    // editInvoice: boolean;
  };
  clients: {
    accessContactDetails: boolean;
    viewClientLastNames: boolean;
  };
  sales: {
    viewIndividualSales: boolean;
    viewListOfOwnSales: boolean;
    viewAllSales: boolean;
    startCheckoutAndModifySales: boolean;
    sellNonRetailProducts: boolean;
    refundPayments: boolean;
    editInvoice: boolean;
  };
  // messages: {
  //   viewIndividualConversations: boolean;
  //   viewAllConversations: boolean;
  //   sendMessages: boolean;
  // };
  reports: {
    salesReport: boolean;
    serviceSales: boolean;
    productSales: boolean;
    salesForecast: boolean;
    employeeSales: boolean;
    bookingRebooking: boolean;
    daysOff: boolean;
    giftCardSale: boolean;
    giftCardUsage: boolean;
    membershipSale: boolean;
    membershipCancellation: boolean;
    packageSummary: boolean;
    packagesSale: boolean;
    paymentSummary: boolean;
    paymentDetail: boolean;
    refund: boolean;
    productInventory: boolean;
    purchaseDetailDate: boolean;
    stockValue: boolean;
    itemPurchaseDetail: boolean;
    backbar: boolean;
    cashflow: boolean;
    businessIntelligenceAppointment: boolean;
    businessIntelligenceForecast: boolean;
    customerRetention: boolean;
    appointmentCancellation: boolean;
  };
  products: {
    manageProducts: boolean;
    managePurchaseOrders: boolean;
  };
  // giftCards: {
  //   manageGiftCards: boolean;
  // };
  // packages: {
  //   managePackages: boolean;
  //   // managePackagesSetups: boolean;
  // };
  // memberships: {
  //   manageMemberships: boolean;
  //   manageMembershipSetups: boolean;
  // };
  // cashDrawer: {
  //   manageCashDrawer: boolean;
  // };
  // timeClock: {
  //   viewTimeClockScrean: boolean;
  //   // manageTimeCards: boolean;
  // };
  // forms: {
  //   viewIndividualFormSubmissions: boolean;
  //   viewAllFormSubmissions: boolean;
  //   manageFormTemplates: boolean;
  // };
  // resources: {
  //   manageResources: boolean;
  //   viewResourcesOnCalendar: boolean;
  // };
  settings: {
    manageEmployees: boolean;
    manageServiceSettings: boolean;
    managePaymentsAccounts: boolean;
    businessDetails: boolean;
    calendarAppointment: boolean;
    timeClock: boolean;
    paymentCheckout: boolean;
    marketing: boolean;
    onlineBooking: boolean;
    messageSetting: boolean;
    cashDrawer: boolean;
    payroll: boolean;
    formTemplate: boolean;
    membership: boolean;
    giftCard: boolean;
    packageSetup: boolean;
    discount: boolean;
    resources: boolean;
  };
  employees: {
    compensationAccess: boolean;
    createEmployee: boolean;
    deleteEmployee: boolean;
    editEmployee: boolean;
    locationAccess: boolean;
    notificationAccess: boolean;
    permissionAccess: boolean;
    serviceAccess: boolean;
    workhourAccess: boolean;
  };
  services: {
    createService: boolean;
    onlineSettingsAccess: boolean,
    customAccessService: boolean;
    customizationAccess: boolean,
    deleteService: boolean;
    editService: boolean;
    employeeAccess: boolean;
    locationAccess: boolean;
    onlineAccessService: boolean;
    resourceAccess: boolean;
  };
  userProfile: {
    changeOwnWorkSchedule: boolean;
    changeOwnServiceAssignments: boolean;
    viewOwnDailyOrWeeklyTotals: boolean;
  };
  // payrolls: {
  //   // viewPayrollScreen: boolean;
  //   // managePayrollAdjustments: boolean;
  //   processPayrollRuns: boolean;
  // };
  // emailMarketing: {
  //   // editCampaigns: boolean;
  //   // sendCampaigns: boolean;
  // };
};

export const EmployeePermissions = () => {
  const { id } = useParams();
  const [employeePermission, setEmployeePermission] = useAtom(
    employeePermissionsAtom
  );

  const {
    data: permissions,
    isError,
    isLoading,
  } = useGetEmployeePermissions(id) as {
    data: permType;
    isError: boolean;
    isLoading: boolean;
  };

  console.log("permissions", permissions)


  useEffect(() => {
    {
      if (!isLoading) {
        setEmployeePermission({
          bookAndChangeOwnAppointments:
            permissions.calendar.bookAndChangeOwnAppointments,
          bookAndOtherPeoplesAppointments:
            permissions.calendar.bookAndOtherPeoplesAppointments,
          changeStatusOfAppointments:
            permissions.calendar.changeStatusOfAppointments,
          createAndChangeOwnTimeBlocks:
            permissions.calendar.createAndChangeOwnTimeBlocks,
          createAndChangePeoplesTimeBlocks:
            permissions.calendar.createAndChangePeoplesTimeBlocks,
          manageWaitlist: permissions.calendar.manageWaitlist,
          viewOtherPeoplesCalendar:
            permissions.calendar.viewOtherPeoplesCalendar,
          // manageCashDrawer: permissions.cashDrawer.manageCashDrawer,
          accessContactDetails: permissions.clients.accessContactDetails,
          viewClientLastNames: permissions.clients.viewClientLastNames,
          // manageFormTemplates: permissions.forms.manageFormTemplates,
          // viewAllFormSubmissions: permissions.forms.viewAllFormSubmissions,
          // viewIndividualFormSubmissions:permissions.forms.viewIndividualFormSubmissions,
          // manageGiftCards: permissions.giftCards.manageGiftCards,
          // manageMembershipSetups:
          //   permissions.memberships.manageMembershipSetups,
          // manageMemberships: permissions.memberships.manageMemberships,
          sendMessages: false,
          viewAllConversations: false,
          viewIndividualConversations:
            false,
          manageProducts: permissions.products.manageProducts,
          managePurchaseOrders: permissions.products.managePurchaseOrders,
          // manageResources: permissions.resources.manageResources,
          // viewResourcesOnCalendar:
          //   permissions.resources.viewResourcesOnCalendar,
          refundPayments: permissions.sales.refundPayments,
          editInvoice: permissions.sales.editInvoice,
          sellNonRetailProducts: permissions.sales.sellNonRetailProducts,
          startCheckoutAndModifySales:
            permissions.sales.startCheckoutAndModifySales,
          viewAllSales: permissions.sales.viewAllSales,
          viewIndividualSales: permissions.sales.viewIndividualSales,
          viewListOfOwnSales: permissions.sales.viewListOfOwnSales,
          // manageTimeCards: permissions.timeClock.manageTimeCards,
          // viewTimeClockScrean: permissions.timeClock.viewTimeClockScrean,
          changeOwnServiceAssignments:
            permissions.userProfile.changeOwnServiceAssignments,
          changeOwnWorkSchedule: permissions.userProfile.changeOwnWorkSchedule,
          viewOwnDailyOrWeeklyTotals:
            permissions.userProfile.viewOwnDailyOrWeeklyTotals,
          // editCampaigns: permissions.emailMarketing.editCampaigns,
          // sendCampaigns: permissions.emailMarketing.sendCampaigns,
          // viewPayrollScreen: permissions.payrolls.viewPayrollScreen,
          // managePayrollAdjustments: permissions.payrolls.managePayrollAdjustments,
          // processPayrollRuns: permissions.payrolls.processPayrollRuns,
          // managePackagesSetups: permissions.packages.managePackagesSetups,
          // managePackages: permissions.packages.managePackagesSetups,
          managePaymentsAccounts: permissions.settings.managePaymentsAccounts,
          manageServiceSettings: permissions.settings.manageServiceSettings,
          manageEmployees: permissions.settings.manageEmployees,
          businessDetails: permissions.settings.businessDetails,
          calendarAppointment: permissions.settings.calendarAppointment,
          timeClock: permissions.settings.timeClock,
          paymentCheckout: permissions.settings.paymentCheckout,
          marketing: permissions.settings.marketing,
          onlineBooking: permissions.settings.onlineBooking,
          messageSetting: permissions.settings.messageSetting,
          cashDrawer: permissions.settings.cashDrawer,
          payroll: permissions.settings.payroll,
          formTemplate: permissions.settings.formTemplate,
          membership: permissions.settings.membership,
          giftCard: permissions.settings.giftCard,
          packageSetup: permissions.settings.packageSetup,
          discount: permissions.settings.discount,
          resources: permissions.settings.resources,
          createEmployee: permissions.employees.createEmployee,
          editEmployee: permissions.employees.editEmployee,
          deleteEmployee: permissions.employees.deleteEmployee,
          locationAccess: permissions.employees.locationAccess,
          notificationAccess: permissions.employees.notificationAccess,
          permissionAccess: permissions.employees.permissionAccess,
          serviceAccess: permissions.employees.serviceAccess,
          workhourAccess: permissions.employees.workhourAccess,
          compensationAccess: permissions.employees.compensationAccess,
          createService: permissions.services.createService,
          editService: permissions.services.editService,
          deleteService: permissions.services.deleteService,
          locationAccessService: permissions.services.locationAccess,
          employeeAccessService: permissions.services.employeeAccess,
          resourceAccessService: permissions.services.resourceAccess,
          customAccessService: permissions.services.customAccessService,
          onlineAccessService: permissions.services.onlineAccessService,
          salesReport: permissions.reports.salesReport,
          serviceSales: permissions.reports.serviceSales,
          productSales: permissions.reports.productSales,
          salesForecast: permissions.reports.salesForecast,
          employeeSales: permissions.reports.employeeSales,
          bookingRebooking: permissions.reports.bookingRebooking,
          daysOff: permissions.reports.daysOff,
          giftCardSale: permissions.reports.giftCardSale,
          giftCardUsage: permissions.reports.giftCardUsage,
          membershipSale: permissions.reports.membershipSale,
          membershipCancellation: permissions.reports.membershipCancellation,
          packageSummary: permissions.reports.packageSummary,
          packagesSale: permissions.reports.packagesSale,
          paymentSummary: permissions.reports.paymentSummary,
          paymentDetail: permissions.reports.paymentDetail,
          refund: permissions.reports.refund,
          productInventory: permissions.reports.productInventory,
          purchaseDetailDate: permissions.reports.purchaseDetailDate,
          stockValue: permissions.reports.stockValue,
          itemPurchaseDetail: permissions.reports.itemPurchaseDetail,
          backbar: permissions.reports.backbar,
          cashflow: permissions.reports.cashflow,
          businessIntelligenceAppointment: permissions.reports.businessIntelligenceAppointment,
          businessIntelligenceForecast: permissions.reports.businessIntelligenceForecast,
          customerRetention: permissions.reports.customerRetention,
          appointmentCancellation: permissions.reports.appointmentCancellation,
        });
      }
    }
  }, [permissions]);


  return (
    <>
      {isLoading ? (
        <Box>
          <Skeleton variant="rounded" sx={{ mt: 2 }} width={'90%'} height={600} />
          <Skeleton variant="rounded" sx={{ mt: 2 }} width={'90%'} height={600} />
        </Box>
      ) : (
        <Box>
          <PermissionsCalender
            employee={id!}
            props={{
              changeStatusOfAppointments:
                employeePermission.changeStatusOfAppointments,
              bookAndChangeOwnAppointments:
                employeePermission.bookAndChangeOwnAppointments,
              viewOtherPeoplesCalendar:
                employeePermission.viewOtherPeoplesCalendar,
              bookAndOtherPeoplesAppointments:
                employeePermission.bookAndOtherPeoplesAppointments,
              createAndChangeOwnTimeBlocks:
                employeePermission.createAndChangeOwnTimeBlocks,
              createAndChangePeoplesTimeBlocks:
                employeePermission.createAndChangePeoplesTimeBlocks,
              manageWaitlist: employeePermission.manageWaitlist,
              // editInvoice: employeePermission.editInvoice
            }}
          />
          <PermissionClient
            employee={id!}
            props={{
              accessContactDetails: employeePermission.accessContactDetails,
              viewClientLastNames: employeePermission.viewClientLastNames,
            }}

          />
          <PermissionsEmployee
            employee={id!}
            props={{
              compensationAccess: employeePermission.compensationAccess,
              createEmployee: employeePermission.createEmployee,
              deleteEmployee: employeePermission.deleteEmployee,
              editEmployee: employeePermission.editEmployee,
              locationAccess: employeePermission.locationAccess,
              notificationAccess: employeePermission.notificationAccess,
              permissionAccess: employeePermission.permissionAccess,
              serviceAccess: employeePermission.serviceAccess,
              workhourAccess: employeePermission.workhourAccess,
            }}          // props={{
          //   accessContactDetails: employeePermission.accessContactDetails,
          //   viewClientLastNames: employeePermission.viewClientLastNames,
          // }}

          />
          <PermissionProducts
            employee={id!}
            props={{
              manageProducts: employeePermission.manageProducts,
              managePurchaseOrders: employeePermission.managePurchaseOrders,
            }}

          />
          <PermissionsService
            employee={id!}
            props={{
              createService: employeePermission.createService,
              customAccessService: employeePermission.customAccessService,
              deleteService: employeePermission.deleteService,
              editService: employeePermission.editService,
              employeeAccess: employeePermission.employeeAccessService,
              locationAccessService: employeePermission.locationAccessService,
              onlineAccessService: employeePermission.onlineAccessService,
              // onlineSettingsAccess: employeePermission.onlineAccessService,
              resourceAccessService: employeePermission.resourceAccessService
            }} />

          <PermissionSales
            employee={id!}
            props={{
              viewIndividualSales: employeePermission.viewIndividualSales,
              viewListOfOwnSales: employeePermission.viewListOfOwnSales,
              viewAllSales: employeePermission.viewAllSales,
              startCheckoutAndModifySales:
                employeePermission.startCheckoutAndModifySales,
              sellNonRetailProducts: employeePermission.sellNonRetailProducts,
              refundPayments: employeePermission.refundPayments,
              editInvoice: employeePermission.editInvoice,
            }}
          />
          <PermissionReports
            employee={id!}
            props={{
              salesReport: employeePermission.salesReport,
              serviceSales: employeePermission.serviceSales,
              productSales: employeePermission.productSales,
              salesForecast: employeePermission.salesForecast,
              employeeSales: employeePermission.employeeSales,
              bookingRebooking: employeePermission.bookingRebooking,
              daysOff: employeePermission.daysOff,
              giftCardSale: employeePermission.giftCardSale,
              giftCardUsage: employeePermission.giftCardUsage,
              membershipSale: employeePermission.membershipSale,
              membershipCancellation: employeePermission.membershipCancellation,
              packageSummary: employeePermission.packageSummary,
              packagesSale: employeePermission.packagesSale,
              paymentSummary: employeePermission.paymentSummary,
              paymentDetail: employeePermission.paymentDetail,
              refund: employeePermission.refund,
              productInventory: employeePermission.productInventory,
              purchaseDetailDate: employeePermission.purchaseDetailDate,
              stockValue: employeePermission.stockValue,
              itemPurchaseDetail: employeePermission.itemPurchaseDetail,
              backbar: employeePermission.backbar,
              cashflow: employeePermission.cashflow,
              businessIntelligenceAppointment: employeePermission.businessIntelligenceAppointment,
              businessIntelligenceForecast: employeePermission.businessIntelligenceForecast,
              customerRetention: employeePermission.customerRetention,
              appointmentCancellation: employeePermission.appointmentCancellation,
            }}
          />
          {/* <PermissionMessage
          employee={id!}
            props={{
              viewIndividualConversations:
                employeePermission.viewIndividualConversations,
              viewAllConversations: employeePermission.viewAllConversations,
              sendMessages: false,
            }}
           
          />

          <PermissionReports
            employee={id!}
            props={{
              salesReport: employeePermission.salesReport,
              serviceSales: employeePermission.serviceSales,
              productSales: employeePermission.productSales,
              salesForecast: employeePermission.salesForecast,
              employeeSales: employeePermission.employeeSales,
              bookingRebooking: employeePermission.bookingRebooking,
              daysOff: employeePermission.daysOff,
              giftCardSale: employeePermission.giftCardSale,
              giftCardUsage: employeePermission.giftCardUsage,
              membershipSale: employeePermission.membershipSale,
              membershipCancellation: employeePermission.membershipCancellation,
              packageSummary: employeePermission.packageSummary,
              packagesSale: employeePermission.packagesSale,
              paymentSummary: employeePermission.paymentSummary,
              paymentDetail: employeePermission.paymentDetail,
              refund: employeePermission.refund,
              productInventory: employeePermission.productInventory,
              purchaseDetailDate: employeePermission.purchaseDetailDate,
              stockValue: employeePermission.stockValue,
              itemPurchaseDetail: employeePermission.itemPurchaseDetail,
              backbar: employeePermission.backbar,
              cashflow: employeePermission.cashflow,
              businessIntelligenceAppointment: employeePermission.businessIntelligenceAppointment,
              businessIntelligenceForecast: employeePermission.businessIntelligenceForecast,
              customerRetention: employeePermission.customerRetention,
              appointmentCancellation: employeePermission.appointmentCancellation,
            }}
          />
          <PermissionProducts
            employee={id!}
            props={{
              manageProducts: employeePermission.manageProducts,
              managePurchaseOrders: employeePermission.managePurchaseOrders,
            }}

          />
          {/* <PermissionGiftCards
            employee={id!}
            props={{ manageGiftCards: employeePermission.manageGiftCards }}

          /> */}
          {/* <PermissionMembership
            employee={id!}
            props={{
              manageMemberships: employeePermission.manageMemberships,
              manageMembershipSetups: employeePermission.manageMembershipSetups,
            }}

          /> */}
          {/* <PermissionCashDrawer
            employee={id!}
            props={{
              manageCashDrawer: employeePermission.manageCashDrawer,
            }}

          />
          <PermissionTimeClock
            employee={id!}
            props={{
              viewTimeClockScrean: employeePermission.viewTimeClockScrean,
              manageTimeCards: employeePermission.manageTimeCards,
            }}

          />
          <PermissionForm
            employee={id!}
            props={{
              viewIndividualFormSubmissions:
                employeePermission.viewIndividualFormSubmissions,
              viewAllFormSubmissions: employeePermission.viewAllFormSubmissions,
              manageFormTemplates: employeePermission.manageFormTemplates,
            }}

          /> */}
          {/* <PermissionResources
            employee={id!}
            props={{
              manageResources: employeePermission.manageResources,
              viewResourcesOnCalendar:
                employeePermission.viewResourcesOnCalendar,
            }}

          /> */}
          {/* <PermissionEmailMarketing
            employee={id!}
            props={{
              editCampaigns: employeePermission.editCampaigns,
              sendCampaigns: employeePermission.sendCampaigns,
            }}

          /> */}
          <PermissionSetting
            employee={id!}
            props={{
              manageEmployees: employeePermission.manageEmployees,
              manageServiceSettings: employeePermission.manageServiceSettings,
              managePaymentsAccounts: employeePermission.managePaymentsAccounts,
              businessDetails: employeePermission.businessDetails,
              calendarAppointment: employeePermission.calendarAppointment,
              timeClock: employeePermission.timeClock,
              paymentCheckout: employeePermission.paymentCheckout,
              marketing: employeePermission.marketing,
              onlineBooking: employeePermission.onlineBooking,
              messageSetting: employeePermission.messageSetting,
              cashDrawer: employeePermission.cashDrawer,
              payroll: employeePermission.payroll,
              formTemplate: employeePermission.formTemplate,
              membership: employeePermission.membership,
              giftCard: employeePermission.giftCard,
              packageSetup: employeePermission.packageSetup,
              discount: employeePermission.discount,
              resources: employeePermission.resources,
            }}

          />
          {/* <PermissionUserProfile
            employee={id!}
            props={{
              changeOwnWorkSchedule: employeePermission.changeOwnWorkSchedule,
              changeOwnServiceAssignments:
                employeePermission.changeOwnServiceAssignments,
              viewOwnDailyOrWeeklyTotals:
                employeePermission.viewOwnDailyOrWeeklyTotals,
            }}

          /> */}
        </Box>
      )}
    </>
  );
};
