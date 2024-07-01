import { useEffect } from 'react';
import { useParams } from 'react-router';
import {
  useGetEmployeePermissions,
  useGetUpdateEmployeePermissions,
} from 'apis/Employee/EmployeeApis';
import { atom, useAtom } from 'jotai';

import { Box } from '@flyksoft/design';

import { PermissionMembership } from './partials/PermissionMembership';
import { PermissionUserProfile } from './partials/PermissionUserProfile';
import {
  PermissionCashDrawer,
  PermissionClient,
  PermissionEmailMarketing,
  PermissionForm,
  PermissionGiftCards,
  PermissionMessage,
  PermissionProducts,
  PermissionReports,
  PermissionResources,
  PermissionSales,
  PermissionsCalender,
  PermissionSetting,
  PermissionTimeClock,
} from './partials';

export const employeePermissionsAtom = atom({
  editCampaigns: false,
  sendCampaigns: false,
  viewPayrollScreen: false,
  managePayrollAdjustments: false,
  processPayrollRuns: false,
  bookAndChangeOwnAppointments: false,
  bookAndOtherPeoplesAppointments: false,
  changeStatusOfAppointments: false,
  createAndChangeOwnTimeBlocks: false,
  createAndChangePeoplesTimeBlocks: false,
  manageWaitlist: false,
  viewOtherPeoplesCalendar: false,
  manageCashDrawer: false,
  accessContactDetails: false,
  viewClientLastNames: false,
  manageFormTemplates: false,
  viewAllFormSubmissions: false,
  viewIndividualFormSubmissions: false,
  manageGiftCards: false,
  manageMembershipSetups: false,
  manageMemberships: false,
  sendMessages: false,
  viewAllConversations: false,
  viewIndividualConversations: false,
  manageProducts: false,
  managePurchaseOrders: false,
  accessCompanyReports: false,
  manageResources: false,
  viewResourcesOnCalendar: false,
  refundPayments: false,
  sellNonRetailProducts: false,
  startCheckoutAndModifySales: false,
  viewAllSales: false,
  viewIndividualSales: false,
  viewListOfOwnSales: false,
  manageTimeCards: false,
  viewTimeClockScrean: false,
  changeOwnServiceAssignments: false,
  changeOwnWorkSchedule: false,
  viewOwnDailyOrWeeklyTotals: false,
  manageEmployees: false,
  manageServiceSettings: false,
  managePaymentsAccounts: false,
  managePackagesSetups: false,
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
  };
  messages: {
    viewIndividualConversations: boolean;
    viewAllConversations: boolean;
    sendMessages: boolean;
  };
  reports: {
    accessCompanyReports: boolean;
  };
  products: {
    manageProducts: boolean;
    managePurchaseOrders: boolean;
  };
  giftCards: {
    manageGiftCards: boolean;
  };
  packages: {
    managePackages: boolean;
    managePackagesSetups: boolean;
  };
  memberships: {
    manageMemberships: boolean;
    manageMembershipSetups: boolean;
  };
  cashDrawer: {
    manageCashDrawer: boolean;
  };
  timeClock: {
    viewTimeClockScrean: boolean;
    manageTimeCards: boolean;
  };
  forms: {
    viewIndividualFormSubmissions: boolean;
    viewAllFormSubmissions: boolean;
    manageFormTemplates: boolean;
  };
  resources: {
    manageResources: boolean;
    viewResourcesOnCalendar: boolean;
  };
  settings: {
    manageEmployees: boolean;
    manageServiceSettings: boolean;
    managePaymentsAccounts: boolean;
  };
  userProfile: {
    changeOwnWorkSchedule: boolean;
    changeOwnServiceAssignments: boolean;
    viewOwnDailyOrWeeklyTotals: boolean;
  };
  payrolls: {
    viewPayrollScreen: boolean;
    managePayrollAdjustments: boolean;
    processPayrollRuns: boolean;
  };
  emailMarketing: {
    editCampaigns: boolean;
    sendCampaigns: boolean;
  };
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
          manageCashDrawer: permissions.cashDrawer.manageCashDrawer,
          accessContactDetails: permissions.clients.accessContactDetails,
          viewClientLastNames: permissions.clients.viewClientLastNames,
          manageFormTemplates: permissions.forms.manageFormTemplates,
          viewAllFormSubmissions: permissions.forms.viewAllFormSubmissions,
          viewIndividualFormSubmissions:
            permissions.forms.viewIndividualFormSubmissions,
          manageGiftCards: permissions.giftCards.manageGiftCards,
          manageMembershipSetups:
            permissions.memberships.manageMembershipSetups,
          manageMemberships: permissions.memberships.manageMemberships,
          sendMessages: permissions.messages.sendMessages,
          viewAllConversations: permissions.messages.viewAllConversations,
          viewIndividualConversations:
            permissions.messages.viewIndividualConversations,
          manageProducts: permissions.products.manageProducts,
          managePurchaseOrders: permissions.products.managePurchaseOrders,
          accessCompanyReports: permissions.reports.accessCompanyReports,
          manageResources: permissions.resources.manageResources,
          viewResourcesOnCalendar:
            permissions.resources.viewResourcesOnCalendar,
          refundPayments: permissions.sales.refundPayments,
          sellNonRetailProducts: permissions.sales.sellNonRetailProducts,
          startCheckoutAndModifySales:
            permissions.sales.startCheckoutAndModifySales,
          viewAllSales: permissions.sales.viewAllSales,
          viewIndividualSales: permissions.sales.viewIndividualSales,
          viewListOfOwnSales: permissions.sales.viewListOfOwnSales,
          manageTimeCards: permissions.timeClock.manageTimeCards,
          viewTimeClockScrean: permissions.timeClock.viewTimeClockScrean,
          changeOwnServiceAssignments:
            permissions.userProfile.changeOwnServiceAssignments,
          changeOwnWorkSchedule: permissions.userProfile.changeOwnWorkSchedule,
          viewOwnDailyOrWeeklyTotals:
            permissions.userProfile.viewOwnDailyOrWeeklyTotals,
          editCampaigns: false,
          sendCampaigns: false,
          viewPayrollScreen: false,
          managePayrollAdjustments: false,
          processPayrollRuns: false,
          managePaymentsAccounts: false,
          manageServiceSettings: false,
          manageEmployees: false,
          managePackagesSetups: false,
          managePackages: false,
        });
      }
    }
  }, [permissions]);
  console.log('employeePermission: ', employeePermission);
  const {
    updateEmployeePermissions,
    isLoading: permissionsUpdateLoading,
    isSuccess: permissionsUpdateSuccess,
  } = useGetUpdateEmployeePermissions(id);
  // useEffect(() => {
  //   updateEmployeePermissions(employeePermission);
  // }, [employeePermission]);
  return (
    <>
      {isLoading ? (
        <div>loading...</div>
      ) : (
        <Box>
          <PermissionsCalender
            perms={{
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
            }}
          />
          <PermissionClient
            perms={{
              accessContactDetails: employeePermission.accessContactDetails,
              viewClientLastNames: employeePermission.viewClientLastNames,
            }}
            setEmployeePermission={setEmployeePermission}
          />
          <PermissionSales
            perms={{
              viewIndividualSales: employeePermission.viewIndividualSales,
              viewListOfOwnSales: employeePermission.viewListOfOwnSales,
              viewAllSales: employeePermission.viewAllSales,
              startCheckoutAndModifySales:
                employeePermission.startCheckoutAndModifySales,
              sellNonRetailProducts: employeePermission.sellNonRetailProducts,
              refundPayments: employeePermission.refundPayments,
            }}
            setEmployeePermission={setEmployeePermission}
          />
          <PermissionMessage
            perms={{
              viewIndividualConversations:
                employeePermission.viewIndividualConversations,
              viewAllConversations: employeePermission.viewAllConversations,
              sendMessages: false,
            }}
            setEmployeePermission={setEmployeePermission}
          />
          <PermissionReports
            perms={{
              accessCompanyReports: employeePermission.accessCompanyReports,
            }}
            setEmployeePermission={setEmployeePermission}
          />
          <PermissionProducts
            perms={{
              manageProducts: employeePermission.manageProducts,
              managePurchaseOrders: employeePermission.managePurchaseOrders,
            }}
            setEmployeePermission={setEmployeePermission}
          />
          <PermissionGiftCards
            perms={{ manageGiftCards: employeePermission.manageGiftCards }}
            setEmployeePermission={setEmployeePermission}
          />
          <PermissionMembership
            perms={{
              manageMemberships: employeePermission.manageMemberships,
              manageMembershipSetups: employeePermission.manageMembershipSetups,
            }}
            setEmployeePermission={setEmployeePermission}
          />
          <PermissionCashDrawer
            perms={{
              manageCashDrawer: employeePermission.manageCashDrawer,
            }}
            setEmployeePermission={setEmployeePermission}
          />
          <PermissionTimeClock
            perms={{
              viewTimeClockScrean: employeePermission.viewTimeClockScrean,
              manageTimeCards: employeePermission.manageTimeCards,
            }}
            setEmployeePermission={setEmployeePermission}
          />
          <PermissionForm
            perms={{
              viewIndividualFormSubmissions:
                employeePermission.viewIndividualFormSubmissions,
              viewAllFormSubmissions: employeePermission.viewAllFormSubmissions,
              manageFormTemplates: employeePermission.manageFormTemplates,
            }}
            setEmployeePermission={setEmployeePermission}
          />
          <PermissionResources
            perms={{
              manageResources: employeePermission.manageResources,
              viewResourcesOnCalendar:
                employeePermission.viewResourcesOnCalendar,
            }}
            setEmployeePermission={setEmployeePermission}
          />
          <PermissionEmailMarketing
            perms={{
              canEditCampaign: employeePermission.editCampaigns,
              canSendCampaign: employeePermission.sendCampaigns,
            }}
            setEmployeePermission={setEmployeePermission}
          />
          <PermissionSetting
            perms={{
              manageEmployees: employeePermission.manageEmployees,
              manageServiceSettings: employeePermission.manageServiceSettings,
              managePaymentsAccounts: employeePermission.managePaymentsAccounts,
            }}
            setEmployeePermission={setEmployeePermission}
          />
          <PermissionUserProfile
            perms={{
              changeOwnWorkSchedule: employeePermission.changeOwnWorkSchedule,
              changeOwnServiceAssignments:
                employeePermission.changeOwnServiceAssignments,
              viewOwnDailyOrWeeklyTotals: false,
            }}
            setEmployeePermission={setEmployeePermission}
          />
        </Box>
      )}
    </>
  );
};
