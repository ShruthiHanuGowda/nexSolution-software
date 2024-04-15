export type NotificationAction =
  | { type: 'UPDATE_ENABLE_SMS_ONLINE'; payload: boolean }
  | { type: 'UPDATE_ENABLE_FOR_OTHER'; payload: boolean }
  | {
      type: 'UPDATE_ENABLE_EMAIL_ONLINE';
      payload: boolean;
    }
  | {
      type: 'UPDATE_ENABLE_WHATS_APP_FOR_NEW_MESSAGES';
      payload: boolean;
    };
