import React, { useEffect, useState } from 'react';

import { Body1, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';

type PermissionClientType = {
  accessContactDetails: boolean;
  viewClientLastNames: boolean;
};

export const PermissionClient: React.FC<PermissionClientType> = ({ perms }) => {
  const [accessContactDetails, setAccessContactDetails] = useState(false);
  const [viewClientLastNames, setViewClientLastNames] = useState(false);

  useEffect(() => {
    setAccessContactDetails(perms?.accessContactDetails);
    setViewClientLastNames(perms?.viewClientLastNames);
  }, [perms]);

  return (
    <Box
      sx={{
        backgroundColor: (theme) => theme.palette.background.paper,
        borderRadius: (theme) => theme.spacing(3),
        border: (theme) => `1px solid ${theme.palette.grey[300]}`,
        boxShadow: (theme) => theme.shadows[17],
        my: { lg: 2, xs: 1 },
        mx: { xs: 2 },
        p: { lg: 4, xs: 2 },
      }}
    >
      <Subtitle2 sx={{ pb: {lg:  4, xs: 2} }}>Cilent</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <SwitchChangerLongType
          checked={true}
          onChange={() => console.log('')}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can access client’s contact details{' '}
              </Body1>
            </>
          }
          subTitle='
           Disable this permission to hide any client contact details (i.e.
                phone number, email address) from this epmloyee.
          '
        />
      </Box>
    </Box>
  );
};
