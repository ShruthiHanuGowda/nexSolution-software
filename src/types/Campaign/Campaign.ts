export interface CampaignFormValues {
  name: string;
  subject: string;
  preview: string;
  customerType: string;
  filter: {
    withServiceProvider: string[];
    withService: string[];
    withServiceInCategory: string[];
    atLocation: string[];
    onDate: {
      startDate: string;
      endDate: string;
    };
    moreThanDaysAgo: {
      daysAgo: number;
      enableClientsWithNoAppointments: boolean;
    };
    hasFutureAppointment: boolean;
    hasNoFutureAppointment: boolean;
    profileCreatedOn: {
      startDate: string;
      endDate: string;
    };
    hadFirstAppointmentOn: {
      startDate: string;
      endDate: string;
    };
    spentMoreThan: number;
    hasMembership: string[];
    birthday: number;
    gender: string;
    referredBy: string;
    tag: string;
  };
  deliveryMethod: string;
  content: string;
  sendType: string;
  status: string;
  schedule: {
    date: string;
    time: string;
  };
}
