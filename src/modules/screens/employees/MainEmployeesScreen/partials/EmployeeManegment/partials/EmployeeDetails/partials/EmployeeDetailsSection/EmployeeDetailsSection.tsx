import { Button } from '@mui/material';

import { Box, List, Subtitle1 } from '@flyksoft/design/components';
import { EditSvg } from '@flyksoft/icons/svg';

import {
  EmployeeDetailsSectionMenuList,
  EmployeeUserDetails,
} from './partials';

export const EmployeeDetailsSection = () => {
  return (
    <Box sx={{ display: 'flex', pt: 4.5, gap: 4 }}>
      <Box>
        <List
          sx={{
            pt: 0,
            '& li': {
              pb: 4,
              pt: 0,
            },
            '& p': {
              color: (theme) => theme.palette.text.secondary,
            },
          }}
        >
          <EmployeeDetailsSectionMenuList title='Details' />
          <EmployeeDetailsSectionMenuList title='Location' />
          <EmployeeDetailsSectionMenuList title='Notifications' />
          <EmployeeDetailsSectionMenuList title='Permissions' />
          <EmployeeDetailsSectionMenuList title='Services' />
          <EmployeeDetailsSectionMenuList title='Work Hours' />
          <EmployeeDetailsSectionMenuList title='Compensation' />
        </List>
      </Box>

      <Box
        sx={{
          backgroundColor: (theme) => theme.palette.background.paper,
          borderRadius: (theme) => theme.spacing(3),
          p: 4,
          pb: 0,
          flex: 1,
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Subtitle1>Details</Subtitle1>
          <Button
            sx={{
              borderColor: (theme) => theme.palette.grey[300] + '!important',
              boxShadow: '0px 2px 10px 0px #E0E0E066',
            }}
            startIcon={<EditSvg />}
          >
            Edit
          </Button>
        </Box>
        <List
          sx={{
            pt: 9,
            '& li': {
              pb: 4,
              pt: 0,
            },
            '& p': {
              color: (theme) => theme.palette.text.secondary,
            },
          }}
        >
          <EmployeeUserDetails title='email' desc='guy4747@gmail.com' />
          <EmployeeUserDetails title='User Type' desc='Normal' />
          <EmployeeUserDetails title='Is service provider' desc='Yes' />
          <EmployeeUserDetails
            title='Online booking direct link'
            desc='http://booking.Flyksoft.com/123456?Staffid=1'
          />
        </List>
      </Box>
    </Box>
  );
};
