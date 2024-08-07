import { useReducer } from 'react';
import {
  employeeHourlyComission,
  employeeProductComission,
  employeeSalaryComission,
  employeeServiceComission,
  Hourly,
  ProductCommission,
  Salary,
  ServiceCommission,
} from './partials';
import { useParams } from 'react-router';
import { CommissionTypes } from 'types/Employee/Compensation';
import { CompensationReducer } from 'reducers/appReducers/Employee/Compensation';
import { useEffect } from 'react';
import { useAtom } from 'jotai';
import { useGetEmployeeCompensation, useUpdateActiveCommissionTypesEmployee } from 'apis/Employee/EmployeeApis';
import { Skeleton } from '@mui/material';

const initialState: CommissionTypes = {
  enableServiceCommission: false,
  enableProductCommission: false,
  enableHourlyCommission: false,
  enableSalary: false,
};

export const EmployeeCompensation = () => {
  const { id } = useParams();

  const [, setServiceCommission] = useAtom(employeeServiceComission);
  const [, setProductCommission] = useAtom(employeeProductComission);
  const [, setHourlyCommission] = useAtom(employeeHourlyComission);
  const [, setSalaryCommission] = useAtom(employeeSalaryComission);


  const [state, dispatch] = useReducer(CompensationReducer, initialState);
  const updateEmployeeCommissionType =
    useUpdateActiveCommissionTypesEmployee();

  const {
    employeeCompensation,
    isLoading,
  } = useGetEmployeeCompensation(id!);

  const submit = async () => {
    updateEmployeeCommissionType.mutateAsync({
      id: id!,
      body: state,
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

    const firstTiers = (employeeCompensation?.serviceCommission?.sliding.tiers ?? []).map((tier, i) => {
      return { ...tier, id: String(i) };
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

    setProductCommission({
      percent: employeeCompensation?.productCommission.defaultPercentage ?? 0
    });
    setHourlyCommission({
      amount: employeeCompensation?.hourlyCommission.amount ?? 0
    });
    setSalaryCommission({
      amount: employeeCompensation?.salary.amount ?? 0
    });



  }, [employeeCompensation]);

  return (
    <>
      {isLoading ? (
        <>
          <Skeleton variant="rounded" sx={{ mt: 2 }} width={'95%'} height={300} />
          <Skeleton variant="rounded" sx={{ mt: 2 }} width={'95%'} height={300} />
          <Skeleton variant="rounded" sx={{ mt: 2 }} width={'95%'} height={300} />
        </>
      ) : (
        <>
          <ServiceCommission
            id={id!}
            service={state.enableServiceCommission}
            dispatch={dispatch}
            submit={submit}
            currencyType={employeeCompensation?.currencyType}
          />
          <ProductCommission
            id={id!}
            product={state.enableProductCommission}
            dispatch={dispatch}
            submit={submit}
          />
          <Hourly
            id={id!}
            hourly={state.enableHourlyCommission}
            dispatch={dispatch}
            submit={submit}
          />
          <Salary
            id={id!}
            salaryState={state.enableSalary}
            dispatch={dispatch}
            submit={submit}
          />
        </>
    )}
    </>
  );
};
