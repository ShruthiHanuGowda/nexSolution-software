import { Button } from '@mui/material';

import { Box, List, Subtitle1 } from '@flyksoft/design/components';
import { EditSvg } from '@flyksoft/icons/svg';

import { EmployeeInfoUserDetails } from './partials';

export const EmployeeInfoDetails = () => {
  return (
    <Box
      sx={{
        backgroundColor: (theme) => theme.palette.background.paper,
        borderRadius: (theme) => theme.spacing(3),
        border: (theme) => `1px solid ${theme.palette.grey[300]}`,
        boxShadow: (theme) => theme.shadows[17],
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
        <EmployeeInfoUserDetails title='email' desc='guy4747@gmail.com' />
        <EmployeeInfoUserDetails title='User Type' desc='Normal' />
        <EmployeeInfoUserDetails title='Is service provider' desc='Yes' />
        <EmployeeInfoUserDetails
          title='Online booking direct link'
          desc='http://booking.Flyksoft.com/123456?Staffid=1'
        />
      </List>
    </Box>
  );
};
