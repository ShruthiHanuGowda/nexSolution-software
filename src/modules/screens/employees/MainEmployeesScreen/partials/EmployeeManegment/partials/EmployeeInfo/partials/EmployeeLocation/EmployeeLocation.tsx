import { useGetEmployeeLocation } from 'apis/Employee/EmployeeApis';
import { useParams } from 'react-router-dom';

import { SelectionBox } from './partials/SelectionBox/SelectionBox';

export const EmployeeLocation = () => {
  const { id } = useParams();
  if (!id) {
    console.error('error');
  }
  const { data: locations, isError, isLoading } = useGetEmployeeLocation(id);
  return (
    <>
      {locations?.results?.map((loc) => <SelectionBox label={loc.name} />)}
    </>
  );
};
