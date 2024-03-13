import { Avatar } from '@mui/material';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { DeleteSvg } from '@flyksoft/icons/svg/common/DeleteSvg';

export const EmployeeItem = ({
  employee,
  excludedEmployees,
  onRemoveEmployee,
}) => {
  return (
    <Grid
      p={2}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
      }}
      container
      direction='row'
      justifyContent='space-between'
    >
      <Grid
        item
        sx={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        direction='row'
      >
        <Avatar
          sx={{
            width: 36,
            height: 36,
            backgroundColor: '#808080',
          }}
          alt='employee list'
        />
        <Body2 ml={1}>{employee.label}</Body2>
      </Grid>
      <Grid
        item
        lg={2}
        justifyContent='center'
        alignItems='center'
        onClick={() => {
          onRemoveEmployee(
            excludedEmployees.filter((item) => item.id !== employee.id)
          );
        }}
      >
        <DeleteSvg />
      </Grid>
    </Grid>
  );
};
