export type CommissionAction =
  | { type: 'UPDATE_ENABLE_SERVICE_COMMISSION'; payload: boolean }
  | { type: 'UPDATE_ENABLE_PRODUCT_COMMISSION'; payload: boolean }
  | {
      type: 'UPDATE_ENABLE_HOURLY_COMMISSION';
      payload: boolean;
    }
  | {
      type: 'UPDATE_ENABLE_SALARY';
      payload: boolean;
    };
