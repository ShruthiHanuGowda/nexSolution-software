import { NumberParam, useQueryParam } from 'use-query-params';

import { Box, List } from '@flyksoft/design/components';

import { EmployeeInfoMenuList } from './partials';

export const EmployeeInfoMenu = () => {
  const [infoBox, setInfoBox] = useQueryParam('info-box', NumberParam);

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
        <EmployeeInfoMenuList
          isActive={infoBox === 0}
          onClick={() => setInfoBox(0)}
          title='Details'
        />
        <EmployeeInfoMenuList
          isActive={infoBox === 1}
          onClick={() => setInfoBox(1)}
          title='Location'
        />
        <EmployeeInfoMenuList
          onClick={() => setInfoBox(2)}
          isActive={infoBox === 2}
          title='Notifications'
        />
        <EmployeeInfoMenuList
          onClick={() => setInfoBox(3)}
          isActive={infoBox === 3}
          title='Permissions'
        />
        <EmployeeInfoMenuList
          isActive={infoBox === 4}
          onClick={() => setInfoBox(4)}
          title='Services'
        />
        <EmployeeInfoMenuList
          onClick={() => setInfoBox(5)}
          isActive={infoBox === 5}
          title='Work Hours'
        />
        <EmployeeInfoMenuList
          onClick={() => setInfoBox(6)}
          isActive={infoBox === 6}
          title='Compensation'
        />
      </List>
    </Box>
  );
};
