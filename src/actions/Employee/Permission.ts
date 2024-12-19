export type PermissionAction =
  | {
    type: 'UPDATE_CALENDAR_PERMISSION';
    payload: {
      bookAndChangeOwnAppointments: boolean;
      bookAndOtherPeoplesAppointments: boolean;
      changeStatusOfAppointments: boolean;
      createAndChangeOwnTimeBlocks: boolean;
      createAndChangePeoplesTimeBlocks: boolean;
      manageWaitlist: boolean;
      viewOtherPeoplesCalendar: boolean;
    };
  }
  | {
    type: 'UPDATE_CLIENTS_PERMISSION';
    payload: {
      accessContactDetails: boolean;
      viewClientLastNames: boolean;
    };
  }
  | {
    type: 'UPDATE_SALES_PERMISSION';
    payload: {
      refundPayments: boolean;
      sellNonRetailProducts: boolean;
      startCheckoutAndModifySales: boolean;
      viewAllSales: boolean;
      viewIndividualSales: boolean;
      viewListOfOwnSales: boolean;
      editInvoice: boolean;
    };
  }
  | {
    type: 'UPDATE_MESSAGES_PERMISSION';
    payload: {
      sendMessages: boolean;
      viewAllConversations: boolean;
      viewIndividualConversations: boolean;
    };
  }
  | {
    type: 'UPDATE_REPORTS_PERMISSION';
    payload: {
      accessCompanyReports: boolean;
    };
  }
  | {
    type: 'UPDATE_PRODUCTS_PERMISSION';
    payload: {
      manageProducts: boolean;
      managePurchaseOrders: boolean;
    };
  }
  | {
    type: 'UPDATE_GIFTSCARDS_PERMISSION';
    payload: {
      manageGiftCards: boolean;
    };
  }
  | {
    type: 'UPDATE_PACKAGES_PERMISSION';
    payload: {
      managePackages: boolean;
      managePackagesSetups: boolean;
    };
  }
  | {
    type: 'UPDATE_MEMBERSHIPS_PERMISSION';
    payload: {
      manageMembershipSetups: boolean;
      manageMemberships: boolean;
    };
  }
  | {
    type: 'UPDATE_CASHDRAWER_PERMISSION';
    payload: {
      manageCashDrawer: boolean;
    };
  }
  | {
    type: 'UPDATE_TIMECLOCK_PERMISSION';
    payload: {
      manageTimeCards: boolean;
      viewTimeClockScrean: boolean;
    };
  }
  | {
    type: 'UPDATE_FORMS_PERMISSION';
    payload: {
      manageFormTemplates: boolean;
      viewAllFormSubmissions: boolean;
      viewIndividualFormSubmissions: boolean;
    };
  }
  | {
    type: 'UPDATE_RESOURCES_PERMISSION';
    payload: {
      manageResources: boolean;
      viewResourcesOnCalendar: boolean;
    };
  }
  | {
    type: 'UPDATE_SETTINGS_PERMISSION';
    payload: {
      manageEmployees: boolean;
      managePaymentsAccounts: boolean;
      manageServiceSettings: boolean;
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
  }
  | {
    type: 'UPDATE_USER_PROFILE_PERMISSION';
    payload: {
      changeOwnServiceAssignments: boolean;
      changeOwnWorkSchedule: boolean;
      viewOwnDailyOrWeeklyTotals: boolean;
    };
  }
  | {
    type: 'UPDATE_PAYROLLS_PERMISSION';
    payload: {
      managePayrollAdjustments: boolean;
      processPayrollRuns: boolean;
      viewPayrollScreen: boolean;
    };
  }
  | {
    type: 'UPDATE_EMAIL_MARKETING_PERMISSION';
    payload: {
      editCampaigns: boolean;
      sendCampaigns: boolean;
    };
  };
