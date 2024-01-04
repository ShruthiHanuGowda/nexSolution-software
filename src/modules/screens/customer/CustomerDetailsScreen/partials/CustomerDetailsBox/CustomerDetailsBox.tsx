import { useEffect } from 'react';
import { useRecoilState } from 'recoil';

import { Box, Grid } from '@flyksoft/design';
import { headerTitleAtom } from '@flyksoft/system/store/atoms/global/headerTitle.atom';

import { CustomerDetailsProfile, CustomerTabs } from './partials';

export const CustomerDetailsBox = () => {
  const [, setHeaderTitle] = useRecoilState(headerTitleAtom);
  useEffect(() => {
    setHeaderTitle({
      title: 'Customer',
      subTitle: 'add customer',
      describe: '',
    });
  }, []);

  return (
    <Box
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        boxShadow: (theme) => theme.shadows[11],
        backgroundColor: (theme) => theme.palette.grey[100],
        border: (theme) => `1.5px solid ${theme.palette.grey[300]}`,
        px: { lg: 3, xs: 3 },
        my: { lg: 1.5, xs: 0 },
      }}
    >
      <Grid
        container
        rowSpacing={{ lg: 0, xs: 1 }}
        columnSpacing={{ xs: 1, sm: 2, md: 5 }}
      >
        <Grid item lg={3.5} xs={12}>
          <CustomerDetailsProfile
            phoneNumber={+97470799177}
            address='Qatar, Sheikh Mohammed bin BlvdBlvd
            Rashid Blvd'
            birthday='08-01-1995'
            customerSince='17-10-2022'
            lastVisit='20-11-2023'
            sales='AED 1145.80'
            balance='AED 201.00'
            cancelation={2}
            point={70}
          />
        </Grid>
        <Grid
          sx={{
            borderLeft: {
              lg: '3px solid #E0E0E0',
              xs: 'none',
            },
          }}
          item
          lg={8.5}
          xs={12}
        >
          <CustomerTabs />
        </Grid>
      </Grid>
    </Box>
  );
};
