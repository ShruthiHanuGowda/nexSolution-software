import { CommissionTypes } from 'types/Employee/Compensation';
import { CommissionAction } from 'actions/Employee/Compensation';

export const CompensationReducer = (
  state: CommissionTypes,
  action: CommissionAction
): CommissionTypes => {
  switch (action.type) {
    case 'UPDATE_ENABLE_SERVICE_COMMISSION':
      return { ...state, enableServiceCommission: action.payload };
    case 'UPDATE_ENABLE_PRODUCT_COMMISSION':
      return { ...state, enableProductCommission: action.payload };
    case 'UPDATE_ENABLE_HOURLY_COMMISSION':
      return { ...state, enableHourlyCommission: action.payload };
    case 'UPDATE_ENABLE_SALARY':
      return { ...state, enableSalary: action.payload };
    default:
      return state;
  }
};
