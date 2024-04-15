import { NotificationTypes } from 'types/Employee/EmployeeNotification';
import { NotificationAction } from 'actions/Employee/Notification';

export const NotificationReducer = (
  state: NotificationTypes,
  action: NotificationAction
): NotificationTypes => {
  switch (action.type) {
    case 'UPDATE_ENABLE_SMS_ONLINE':
      return { ...state, enableSMSForOnline: action.payload };
    case 'UPDATE_ENABLE_FOR_OTHER':
      return { ...state, enableSMSForOther: action.payload };
    case 'UPDATE_ENABLE_EMAIL_ONLINE':
      return { ...state, enableEmailForOnline: action.payload };
    case 'UPDATE_ENABLE_WHATS_APP_FOR_NEW_MESSAGES':
      return { ...state, enableWhatsappForNewMessages: action.payload };
    default:
      return state;
  }
};
