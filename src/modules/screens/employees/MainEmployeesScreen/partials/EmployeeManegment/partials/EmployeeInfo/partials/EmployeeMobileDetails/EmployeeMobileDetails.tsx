import { IEmployeeDetails } from 'types/Employee/EmployeeInfo';

import { Body2, Box, Button, List, useTheme } from '@flyksoft/design';
import { EditSvg } from '@flyksoft/icons/svg';

import { EmployeeInfoUserDetails } from '../EmployeeInfoDetails/partials';
interface IEmployeeMobileDetailsProps {
  employeeDetails: IEmployeeDetails;
}

export const EmployeeMobileDetails: React.FC<IEmployeeMobileDetailsProps> = (
  props
) => {
  const { email, userType, isServiceProvider, directLink } =
    props.employeeDetails;
  const theme = useTheme();
  return (
    <Box
      sx={{
        backgroundColor: (theme) => theme.palette.background.paper,
        borderRadius: (theme) => theme.spacing(3),
        m: { lg: 2, xs: 1 },
        p: 2,
        pb: 0,
        flex: 1,
        width: '95%',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          borderBottom: (theme) => `1px solid ${theme.palette.grey[400]}`,
          justifyContent: 'space-between',
          pb: 1,
          alignItems: 'center',
        }}
      >
        <Body2 fontWeight={600}>Details</Body2>
        <Button
          size='small'
          sx={{
            fontSize: 10,
            px: 1.5,
            py: 0.3,
            color: (theme) => theme.palette.primary.darker + '!important',
            borderColor: (theme) => theme.palette.grey[300] + '!important',
            boxShadow: '0px 2px 10px 0px #E0E0E066',
          }}
          startIcon={<EditSvg fontSize='small' />}
          variant='outlined'
        >
          Edit
        </Button>
      </Box>
      <List
        sx={{
          '& li': {
            pb: { lg: 4, xs: 2 },
            pt: 0,
          },
          '& p': {
            color: (theme) => theme.palette.text.secondary,
          },
        }}
      >
        <EmployeeInfoUserDetails title='Email' desc={email} />
        <EmployeeInfoUserDetails title='User Type' desc={userType??''} />
        <EmployeeInfoUserDetails
          title='Is service provider'
          desc={isServiceProvider ? 'Yes' : 'No'}
        />
        <EmployeeInfoUserDetails
          title='Online booking direct link'
          desc={directLink}
        />
      </List>
    </Box>
  );
};
