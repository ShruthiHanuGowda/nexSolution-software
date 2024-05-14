import React from 'react';

export interface ISendOption {
  value: string;
  disabled: boolean;
  onClick: () => void;
  Icon: React.ReactNode;
}