import { useEffect, useState } from 'react';

import { Body1, Body2, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';

type PermissionReportsType = {
  accessCompanyReports: boolean;
};

export const PermissionReports = ({ perms }) => {
  const [accessCompanyReports, setAccessCompanyReports] = useState(false);
  useEffect(() => {
    setAccessCompanyReports(perms?.accessCompanyReports);
  }, []);
  return (
    <Box
      sx={{
        backgroundColor: (theme) => theme.palette.background.paper,
        borderRadius: (theme) => theme.spacing(3),
        border: (theme) => `1px solid ${theme.palette.grey[300]}`,
        boxShadow: (theme) => theme.shadows[17],
        my: 2,
        mx: { xs: 2 },
        p: {lg: 4 , xs: 2},
      }}
    >
      <Subtitle2 sx={{ pb: {lg: 4 , xs :2 } }}>Reports</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <SwitchChangerLongType
          onChange={() => console.log('')}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can access company reports
              </Body1>
            </>
          }
          subTitle='Grants access to all available reports'
          checked={true}
        />
      </Box>
    </Box>
  );
};
