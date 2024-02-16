import { useReducer, useState } from 'react';
import {
  Hourly,
  ProductCommission,
  Salary,
  ServiceCommission,
} from './partials';
import { useParams } from 'react-router';
import {
  useGetEmployeeCompensationQuery,
  useUpdateActiveCommissionTypesEmpmloyeeMutation,
} from 'apis/Employee';
import { CommissionTypes } from 'types/Employee/Compensation';
import { CompensationReducer } from 'reducers/appReducers/Employee/Compensation';
import { useEffect } from 'react';

const initialState: CommissionTypes = {
  enableServiceCommission: false,
  enableProductCommission: false,
  enableHourlyCommission: false,
  enableSalary: false,
};

export const EmployeeCompensation = () => {
  const { id } = useParams();
  const [state, dispatch] = useReducer(CompensationReducer, initialState);
  const [updateActiveCommissionTypes] =
    useUpdateActiveCommissionTypesEmpmloyeeMutation();

  const {
    data: employeeCompensation,
    error,
    isLoading,
  } = useGetEmployeeCompensationQuery({
    employeeId: id,
  });

  const submit = async () => {
    const updateResult = await updateActiveCommissionTypes({
      id: id,
      activeCommissionTypes: state,
    });
  };

  useEffect(() => {
    if (employeeCompensation) {
      dispatch({
        type: 'UPDATE_ENABLE_HOURLY_COMMISSION',
        payload: employeeCompensation.hourlyCommission.isActive,
      });
      dispatch({
        type: 'UPDATE_ENABLE_PRODUCT_COMMISSION',
        payload: employeeCompensation.productCommission.isActive,
      });
      dispatch({
        type: 'UPDATE_ENABLE_SALARY',
        payload: employeeCompensation.salary.isActive,
      });
      dispatch({
        type: 'UPDATE_ENABLE_SERVICE_COMMISSION',
        payload: employeeCompensation.serviceCommission.isActive,
      });
    }
  }, [employeeCompensation]);

  return (
    <>
      <ServiceCommission
        service={state.enableServiceCommission}
        dispatch={dispatch}
        submit={submit}
      />
      <ProductCommission
        product={state.enableProductCommission}
        dispatch={dispatch}
        submit={submit}
      />
      <Hourly
        hourly={state.enableHourlyCommission}
        dispatch={dispatch}
        submit={submit}
      />
      <Salary
        salaryState={state.enableSalary}
        dispatch={dispatch}
        submit={submit}
      />
    </>
  );
};
