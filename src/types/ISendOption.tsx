import React from 'react';

export interface ISendOption {
  value: string;
  feild: | 'firstReminderText'
  | 'secondReminderText'
  | 'firstReminderEmail'
  | 'secondReminderEmail'
  | 'confirmationText'
  | 'confirmationEmail';
  disabled: boolean;
  onClick: () => void;
  Icon: React.ReactNode;
}