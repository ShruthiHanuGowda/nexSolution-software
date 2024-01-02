import {
  Hourly,
  ProductCommission,
  Salary,
  ServiceCommission,
} from './partials';

export const EmployeeCompensation = () => {
  return (
    <>
      <ServiceCommission />
      <ProductCommission />
      <Hourly />
      <Salary />
    </>
  );
};
