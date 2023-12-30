import { NumberParam, useQueryParam } from 'use-query-params';

import { Box, List } from '@flyksoft/design/components';

import { EmployeeInfoMenuList } from './partials';

export const EmployeeInfoMenu = () => {
  const [, setInfoBox] = useQueryParam('info-box', NumberParam);

  return (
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
        <EmployeeInfoMenuList onClick={() => setInfoBox(0)} title='Details' />
        <EmployeeInfoMenuList onClick={() => setInfoBox(1)} title='Location' />
        <EmployeeInfoMenuList
          onClick={() => setInfoBox(2)}
          title='Notifications'
        />
        <EmployeeInfoMenuList
          onClick={() => setInfoBox(3)}
          title='Permissions'
        />
        <EmployeeInfoMenuList onClick={() => setInfoBox(4)} title='Services' />
        <EmployeeInfoMenuList
          onClick={() => setInfoBox(5)}
          title='Work Hours'
        />
        <EmployeeInfoMenuList
          onClick={() => setInfoBox(6)}
          title='Compensation'
        />
      </List>
    </Box>
  );
};
