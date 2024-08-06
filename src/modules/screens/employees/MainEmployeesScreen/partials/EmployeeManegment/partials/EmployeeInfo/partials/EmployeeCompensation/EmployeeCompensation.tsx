import { useReducer, useState } from 'react';
import {
  employeeServiceComission,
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
import { useAtom } from 'jotai';

const initialState: CommissionTypes = {
  enableServiceCommission: false,
  enableProductCommission: false,
  enableHourlyCommission: false,
  enableSalary: false,
};

export const EmployeeCompensation = () => {
  const { id } = useParams();

  const [, setServiceCommission] = useAtom(employeeServiceComission);


  const [state, dispatch] = useReducer(CompensationReducer, initialState);
  const [updateActiveCommissionTypes] =
    useUpdateActiveCommissionTypesEmpmloyeeMutation();

  const {
    data: employeeCompensation,
    error,
    isLoading,
  } = useGetEmployeeCompensationQuery({
    employeeId: id!,
  });

  const submit = async () => {
    const updateResult = await updateActiveCommissionTypes({
      id: id!,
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

    const firstTiers= (employeeCompensation?.serviceCommission?.sliding.tiers ?? []).map((tier, i) => {
      return {...tier , id: String(i)};
    });
    setServiceCommission({
      serviceCommissionType: (employeeCompensation?.serviceCommission?.serviceCommissionType ?? 'basic'),
      basic: {
        percent: employeeCompensation?.serviceCommission?.basic.defaultPercentage ?? 0
      },
      sliding: {
        tiers: firstTiers,
        type: (employeeCompensation?.serviceCommission?.sliding.type ?? 'zeroBased')
      }
    });

   
    
  }, [employeeCompensation]);

  return (
    <>
      <ServiceCommission
        id={id!}
        service={state.enableServiceCommission}
        dispatch={dispatch}
        submit={submit}
        currencyType={employeeCompensation?.currencyType}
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
