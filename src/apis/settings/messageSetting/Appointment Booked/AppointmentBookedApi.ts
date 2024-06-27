import { BASE_URL } from '@flyksoft/helpers/constants';
import axios from 'axios';

export interface appointmentBookedResponse {
  sendForAllBookingsText: {
    enableSendForAppointmentBookedOnline: boolean;
    enableSendForAppointmentsBookedByStaff: boolean;
    enableIncludeFormRequests: boolean;
    message?: string;
  };
  sendForAllBookingsEmail: {
    enableSendForAppointmentBookedOnline: boolean;
    enableSendForAppointmensBookedByStaff: boolean;
    message?: string;
  };
  sendForOnlineBookingsOnly: {
    branch: {
      id: string;
      name: string;
    };
    email?: string;
  }[];
  sendForStaffMadeBookingsOnly: {
    branch: {
      id: string;
      name: string;
    };
    email?: string;
  }[];
  firstReminderText: {
    category?: number;
    includeFormRequest: boolean;
    message?: string;
  };
  secondReminderText: {
    category?: number;
    includeFormRequest: boolean;
    message?: string;
  };
  firstReminderEmail: {
    category?: number;
    message?: string;
  };
  secondReminderEmail: {
    category?: number;
    message?: string;
  };
  confirmationEmail: {
    category?: number;
    message?: string;
  };
  confirmationText: {
    category?: number;
    message?: string;
  };
}

export const messageSettingsAppointmentBookedApi =
  async (): Promise<appointmentBookedResponse> => {
    const response = await axios.get(
      `${BASE_URL}/messageSettings/appointmentBooked`
    );
    if (response.status !== 200) {
      throw new Error(response.statusText);
    }
    return response.data;
  };

export interface MSABTextReminderOptionsRequest {
  field: 'firstReminderText' | 'secondReminderText';
  includeFormRequest: boolean;
}
export const MSABTextReminderOptionsApi = async (
  data: MSABTextReminderOptionsRequest
): Promise<any> => {
  const response = await axios.patch(
    `${BASE_URL}/messageSettings/appointmentBooked/textReminderOptions`,
    data
  );
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export interface MSABSendForAllBookingsTextOptionsRequest {
  enableSendForAppointmentsBookedByStaff: boolean;
  enableIncludeFormRequests: boolean;
}
export const MSABSendForAllBookingsTextOptionsApi = async (
  data: MSABSendForAllBookingsTextOptionsRequest
): Promise<any> => {
  const response = await axios.patch(
    `${BASE_URL}/messageSettings/appointmentBooked/sendForAllBookingsTextOptions`,
    data
  );
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export interface MSABSendForAllBookingsEmailOptionsRequest {
  enableSendForAppointmentsBookedByStaff: boolean;
}
export const MSABSendForAllBookingsEmailOptionsApi = async (
  data: MSABSendForAllBookingsEmailOptionsRequest
): Promise<any> => {
  const response = await axios.patch(
    `${BASE_URL}/messageSettings/appointmentBooked/sendForAllBookingsEmailOptions`,
    data
  );
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export const MSABDeleteReminderToGroupApi = async (
  reminder: string
): Promise<any> => {
  const response = await axios.delete(
    `${BASE_URL}/messageSettings/appointmentBooked/reminderToGroup/${reminder}`
  );
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export interface MSABMoveReminderToGroupRequest {
  feild:
    | 'firstReminderText'
    | 'secondReminderText'
    | 'firstReminderEmail'
    | 'secondReminderEmail'
    | 'confirmationText'
    | 'confirmationEmail';
  category: 0 | 1 | 2 | 3;
}
export const MSABMoveReminderToGroupApi = async (
  data: MSABMoveReminderToGroupRequest
): Promise<any> => {
  const response = await axios.patch(
    `${BASE_URL}/messageSettings/appointmentBooked/moveReminderToGroup`,
    data
  );
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export interface MSABAddReminderToGroupRequest {
  feild:
    | 'firstReminderText'
    | 'secondReminderText'
    | 'firstReminderEmail'
    | 'secondReminderEmail'
    | 'confirmationText'
    | 'confirmationEmail';
  category: 0 | 1 | 2 | 3;
}
export const MSABAddReminderToGroupApi = async (
  data: MSABAddReminderToGroupRequest
): Promise<any> => {
  const response = await axios.post(
    `${BASE_URL}/messageSettings/appointmentBooked/addReminderToGroup`,
    data
  );
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export interface MSABshowEmployeeNameRequest {
  enableShowStaffName: boolean;
}
export const MSABshowEmployeeNameApi = async (
  data: MSABshowEmployeeNameRequest
): Promise<any> => {
  const response = await axios.patch(
    `${BASE_URL}/messageSettings/advancedSettings/showEmployeeName`,
    data
  );
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export interface MSadvancedSettingsRequest {
  enableShowStaffName: boolean;
}
export const MSadvancedSettingsApi = async (): Promise<{
  enableShowStaffName: boolean;
}> => {
  const response = await axios.get(
    `${BASE_URL}/messageSettings/advancedSettings`
  );
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export interface emailPreviewApiRequest {
  emails: string;
  field:
    | 'saleClosedEmail'
    | 'appointmentBooked.emailToCustomerWithAppointmentInfo'
    | 'appointmentBooked.internalEmailForOnlineBookings'
    | 'appointmentBooked.internalEmailForStaffBookings'
    | 'appointmentBooked.emailReminder'
    | 'appointmentBooked.emailConfirmation'
    | 'appointmentCanceled.sendForAllCancellationsEmail'
    | 'appointmentCanceled.internalEmailForCustomerSelfCancellation'
    | 'formSubmitted.internalEmailNotification'
    | 'waitlistEntries.clientWasAddedEmail'
    | 'waitlistEntries.internalEmailForNewEntry'
    | 'checkInProcess.priorToAppointmentTimeEmail'
    | 'checkInProcess.memberPressesNotifyEmail'
    | 'saleClosed.thanksEmail'
    | 'giftcards.sendPurchasedOnline.emailWithReceiptToBuyer'
    | 'giftcards.sendPurchasedOnline.emailWithGiftCardDetailsToRecipient'
    | 'giftcards.sendPurchasedOnline.specificEmailAddress'
    | 'giftcards.sendGiftCardByStaffMember'
    | 'memberships.wasStartedEmail'
    | 'memberships.beforeRenewalEmail'
    | 'memberships.renewalWasSuccessfulEmail'
    | 'memberships.wasCanceledEmail';

  message: string | null;
}
export const emailPreviewApi = async (
  data: emailPreviewApiRequest
): Promise<any> => {
  const response = await axios.post(`${BASE_URL}/email/preview`, data);
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export interface textPreviewApiRequest {
  phone: {
    prefix: string;
    number: string;
  };
  field:
    | 'appointmentBooked.confirmationText'
    | 'appointmentBooked.secondReminderText'
    | 'appointmentBooked.firstReminderText'
    | 'appointmentBooked.sendForAllBookings'
    | 'appointmentCanceled.sendForAllCancellationsText'
    | 'waitlistEntries.clientWasAddedText'
    | 'checkInProcess.priorToAppointmentTimeText'
    | 'checkInProcess.memberPressesNotifyText'
    | 'checkInProcess.priorToAppointmentTimeText';
  message: string | null;
}
export const textPreviewApi = async (
  data: textPreviewApiRequest
): Promise<any> => {
  const response = await axios.post(`${BASE_URL}/text/preview`, data);
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export interface UpdateMessageSettingsTextPartsRequest {
  field:
    | 'appointmentBooked.sendForAllBookingsText'
    | 'appointmentCanceled.sendForAllCancellationsText'
    | 'waitlistEntries.clientWasAddedText'
    | 'checkInProcess.priorToAppointmentTimeText'
    | 'checkInProcess.memberPressesNotifyText'
    | 'checkInProcess.priorToAppointmentTimeText';
  message: string;
}
export const UpdateMessageSettingsTextPartsApi = async (
  data: UpdateMessageSettingsTextPartsRequest
): Promise<any> => {
  const response = await axios.put(
    `${BASE_URL}/messageSettings/textParts`,
    data
  );
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export const DeleteMessageSettingsTextPartsApi = async (
  field: string
): Promise<any> => {
  const response = await axios.delete(`${BASE_URL}/messageSettings/textParts`, {
    params: field,
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export interface UpdateMessageSettingsEmailPartsRequest {
  field:
    | 'appointmentBooked.sendForAllBookingsEmail'
    | 'appoinetmentBooked.confirmationEmail'
    | 'appoinetmentBooked.secondReminderEmail'
    | 'appointmentBooked.firstReminderEmail'
    | 'saleClosedEmail'
    | 'appointmentCanceled.sendForAllCancellationsEmail'
    | 'waitlistEntries.clientWasAddedEmail'
    | 'checkInProcess.priorToAppointmentTimeEmail'
    | 'checkInProcess.memberPressesNotifyEmail'
    | 'checkInProcess.priorToAppointmentTimeEmail'
    | 'memberships.wasStartedEmail'
    | 'memberships.beforeRenewalEmail'
    | 'memberships.renewalWasSuccessfulEmail'
    | 'memberships.wasCanceledEmail'
    | 'giftcards.sendPurchasedOnline.emailWithReceipt'
    | 'giftcards.sendPurchasedOnline.emailWithGiftCardDetails'
    | 'giftcards.sendPurchasedOnline.specificEmailAddress'
    | 'giftcards.sendGiftCardByStaffMember';
  message: string;
}
export const UpdateMessageSettingsEmailPartsApi = async (
  data: UpdateMessageSettingsEmailPartsRequest
): Promise<any> => {
  const response = await axios.put(
    `${BASE_URL}/messageSettings/emailParts`,
    data
  );
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export const DeleteMessageSettingsEmailPartsApi = async (
  field: string
): Promise<any> => {
  const response = await axios.delete(
    `${BASE_URL}/messageSettings/emailParts`,
    { params: field }
  );
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export interface UpdateMessageSettingssetInternalEmailsRequest {
  field:
    | 'appointmentBooked.sendForOnlineBookingsOnly'
    | 'appointmentBooked.sendForStaffMadeBookingsOnly'
    | 'appointmentCanceled.sendWhenCustomersCancel'
    | 'waitlistEntries.newOpening';
  emails: {
    branch: string;
    email: string;
  }[];
}
export const UpdateMessageSettingssetInternalEmailsApi = async (
  data: UpdateMessageSettingssetInternalEmailsRequest
): Promise<any> => {
  const response = await axios.patch(
    `${BASE_URL}/messageSettings/setInternalEmails`,
    data
  );
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export const deleteMessageSettingssetInternalEmailsApi = async (
  field: string
): Promise<any> => {
  console.log('inja', field);
  const response = await axios.delete(
    `${BASE_URL}/messageSettings/setInternalEmails?field=${field}`
  );
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};
