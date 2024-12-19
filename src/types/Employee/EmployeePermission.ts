export type PermissionTypes = {
  calendar: {
    bookAndChangeOwnAppointments: boolean;
    bookAndOtherPeoplesAppointments: boolean;
    changeStatusOfAppointments: boolean;
    createAndChangeOwnTimeBlocks: boolean;
    createAndChangePeoplesTimeBlocks: boolean;
    manageWaitlist: boolean;
    viewOtherPeoplesCalendar: boolean;
  };
  cashDrawer: {
    manageCashDrawer: boolean;
  };
  clients: {
    accessContactDetails: boolean;
    viewClientLastNames: boolean;
  };
  emailMarketing: {
    editCampaigns: boolean;
    sendCampaigns: boolean;
  };
  forms: {
    manageFormTemplates: boolean;
    viewAllFormSubmissions: boolean;
    viewIndividualFormSubmissions: boolean;
  };
  giftCards: {
    manageGiftCards: boolean;
  };
  memberships: {
    manageMembershipSetups: boolean;
    manageMemberships: boolean;
  };
  messages: {
    sendMessages: boolean;
    viewAllConversations: boolean;
    viewIndividualConversations: boolean;
  };
  packages: {
    managePackages: boolean;
    managePackagesSetups: boolean;
  };
  payrolls: {
    managePayrollAdjustments: boolean;
    processPayrollRuns: boolean;
    viewPayrollScreen: boolean;
  };
  products: {
    manageProducts: boolean;
    managePurchaseOrders: boolean;
  };
  reports: {
    accessCompanyReports: boolean;
  };
  resources: {
    manageResources: boolean;
    viewResourcesOnCalendar: boolean;
  };
  sales: {
    refundPayments: boolean;
    sellNonRetailProducts: boolean;
    startCheckoutAndModifySales: boolean;
    viewAllSales: boolean;
    viewIndividualSales: boolean;
    viewListOfOwnSales: boolean;
    editInvoice: boolean;
  };
  settings: {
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
  timeClock: {
    manageTimeCards: boolean;
    viewTimeClockScrean: boolean;
  };
  userProfile: {
    changeOwnServiceAssignments: boolean;
    changeOwnWorkSchedule: boolean;
    viewOwnDailyOrWeeklyTotals: boolean;
  };
};
