import { useParams } from 'react-router-dom';
import { useGetEmployeeLocation } from 'apis/Employee/EmployeeApis';

import { SelectionBox } from './partials/SelectionBox/SelectionBox';
import { Skeleton } from '@mui/material';
import { Box } from '@mui/material';

export const EmployeeLocation = () => {
  const { id } = useParams();
  if (!id) {
    console.error('error');
  }
  const { data: locations, isError, isLoading } = useGetEmployeeLocation(id);
  return (
    <>
     {isLoading ? (
        <Box>
        <Skeleton variant="rounded" sx={{mt:4}} width={470} height={103} />
        <Skeleton variant="rounded" sx={{mt:4}} width={470} height={103} />
        <Skeleton variant="rounded" sx={{mt:4}} width={470} height={103} />
      </Box>
      ) : (
      (locations?.results??[]).map((loc) => (
        <SelectionBox
          key={loc.id}
          label={loc.name}
          id={loc.id}
          isActive={loc.isActive}
          locationCounts={locations?.results?.length}
        />
      ))
    )}
    </>
  );
};
